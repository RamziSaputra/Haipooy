import { useRef, useState } from 'react'
import photos from '../photos'
import { Icon } from './Ornaments'

const wrap = index => (index + photos.length) % photos.length

function circularOffset(itemIndex, currentIndex) {
  const total = photos.length
  let diff = (itemIndex - currentIndex + total) % total
  if (diff > total / 2) diff -= total
  return diff
}

function slotClass(offset) {
  if (offset === 0) return 'slot-center'
  if (offset === -1) return 'slot-left'
  if (offset === 1) return 'slot-right'
  if (offset === -2 || offset === -3) return 'slot-out-left'
  if (offset === 2 || offset === 3) return 'slot-out-right'
  return 'slot-far'
}

function Paging({ index, move }) {
  return (
    <div className="paging">
      <button className="round" type="button" aria-label="Foto sebelumnya" onClick={() => move(-1)}>
        <Icon name="prev" />
      </button>
      <span aria-live="polite">{index + 1} / {photos.length}</span>
      <button className="round" type="button" aria-label="Foto berikutnya" onClick={() => move(1)}>
        <Icon name="next" />
      </button>
    </div>
  )
}

export default function GallerySection() {
  const [slide, setSlide] = useState({ index: 0, prev: null, dir: 0, step: 0 })
  const { index, prev, dir, step } = slide
  const dialog = useRef(null)
  const track = useRef(null)
  const drag = useRef(null)
  const suppressClick = useRef(false)
  const viewerSwipe = useRef(null)

  function move(delta) {
    setSlide(current => ({
      index: wrap(current.index + delta),
      prev: current.index,
      dir: delta > 0 ? 1 : -1,
      step: current.step + 1,
    }))
  }

  function openPhoto(target) {
    if (suppressClick.current) {
      suppressClick.current = false
      return
    }
    setSlide(current => ({
      index: target,
      prev: null,
      dir: 0,
      step: current.step + 1,
    }))
    dialog.current.showModal()
  }

  function resetDrag() {
    if (!track.current) return
    track.current.dataset.dragging = 'false'
    track.current.style.setProperty('--drag', '0px')
  }

  function onPointerDown(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return
    suppressClick.current = false
    drag.current = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      dx: 0,
      axis: null,
    }
  }

  function onPointerMove(event) {
    const state = drag.current
    if (!state || state.id !== event.pointerId) return
    const dx = event.clientX - state.x
    const dy = event.clientY - state.y
    if (!state.axis) {
      if (Math.abs(dy) > 8 && Math.abs(dy) > Math.abs(dx)) {
        drag.current = null
        return
      }
      if (Math.abs(dx) > 8) {
        state.axis = 'x'
        track.current.dataset.dragging = 'true'
        track.current.setPointerCapture?.(event.pointerId)
      } else {
        return
      }
    }
    state.dx = dx
    // Slight resistance so dragging feels tactile and weighted.
    track.current.style.setProperty('--drag', (dx * 0.72).toFixed(1) + 'px')
  }

  function onPointerEnd(event) {
    const state = drag.current
    if (!state || state.id !== event.pointerId) return
    drag.current = null
    if (state.axis !== 'x') return
    track.current?.releasePointerCapture?.(event.pointerId)
    resetDrag()
    suppressClick.current = true
    window.setTimeout(() => { suppressClick.current = false }, 100)
    if (Math.abs(state.dx) > 42) move(state.dx > 0 ? -1 : 1)
  }

  function onViewerTouchStart(event) {
    viewerSwipe.current = event.touches.length === 1 ? event.touches[0] : null
  }

  function onViewerTouchEnd(event) {
    if (!viewerSwipe.current) return
    const { clientX, clientY } = event.changedTouches[0]
    const dx = clientX - viewerSwipe.current.clientX
    const dy = clientY - viewerSwipe.current.clientY
    viewerSwipe.current = null
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.4) move(dx > 0 ? -1 : 1)
  }

  function onKeyDown(event) {
    if (event.key === 'ArrowLeft') move(-1)
    if (event.key === 'ArrowRight') move(1)
  }

  const enterClass = dir === 1 ? 'viewer-enter-next' : dir === -1 ? 'viewer-enter-prev' : 'viewer-enter-open'
  const leaveClass = dir === 1 ? 'viewer-leave-next' : 'viewer-leave-prev'

  return (
    <section className="chapter gallery" id="album" data-reveal onKeyDown={onKeyDown}>
      <h2>Potret kesayanganku</h2>
      <p className="hint">Geser atau ketuk foto untuk melihatnya lebih dekat.</p>
      <div className="prints" ref={track} data-dragging="false"
        onPointerDown={onPointerDown} onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd} onPointerCancel={onPointerEnd}>
        {photos.map((photo, number) => {
          const offset = circularOffset(number, index)
          const visible = Math.abs(offset) <= 1
          return (
            <button type="button" key={photo.src} className={'print ' + slotClass(offset)}
              aria-label={'Perbesar foto ' + (number + 1) + ', ' + photo.alt}
              aria-hidden={!visible} tabIndex={visible ? 0 : -1} inert={!visible}
              onClick={() => openPhoto(number)}>
              <img src={photo.src} alt={photo.alt} loading="eager" decoding="async"
                draggable={false} style={{ objectPosition: photo.position }} />
            </button>
          )
        })}
      </div>
      <Paging index={index} move={move} />
      <dialog className="viewer" aria-label="Foto ukuran penuh" ref={dialog}
        onClick={e => { if (e.target === e.currentTarget) dialog.current.close() }}>
        <button type="button" className="round close-viewer" onClick={() => dialog.current.close()}
          aria-label="Tutup foto">
          <Icon name="close" />
        </button>
        <div className="viewer-stage" onTouchStart={onViewerTouchStart}
          onTouchEnd={onViewerTouchEnd} onTouchCancel={() => { viewerSwipe.current = null }}>
          {prev !== null && dir !== 0 && (
            <img key={'prev-' + step} className={'viewer-slide ' + leaveClass}
              src={photos[prev].src} alt="" aria-hidden="true" draggable={false} />
          )}
          <img key={'curr-' + step} className={'viewer-slide ' + enterClass}
            src={photos[index].src} alt={photos[index].alt} decoding="async" draggable={false} />
        </div>
        <Paging index={index} move={move} />
      </dialog>
    </section>
  )
}
