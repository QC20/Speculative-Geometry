/*
/***********************

Created by Jonas Kjeldmand Jensen
February 2026

[This script initializes a full-viewport particle/attraction
animation using a small ThreeJS component. The animation is sized
to the browser viewport and updates on resize. A button cycles
random lighting colors.]

***********************/

// Licence CC BY-NC-SA 4.0
// Attribution — You must give appropriate credit.
// NonCommercial — You may not use the material for commercial purposes.

import AttractionCursor from "https://cdn.jsdelivr.net/npm/threejs-components@0.0.26/build/cursors/attraction1.min.js"

const canvas = document.getElementById('canvas')

if (!canvas) {
  console.error('Canvas element not found: #canvas')
} else {
  // ensure canvas fills the viewport and has device-pixel sizing
  function setCanvasSize() {
    const dpr = window.devicePixelRatio || 1
    canvas.style.width = '100vw'
    canvas.style.height = '100vh'
    canvas.width = Math.max(1, Math.floor(window.innerWidth * dpr))
    canvas.height = Math.max(1, Math.floor(window.innerHeight * dpr))
  }

  setCanvasSize()

  // Create the animation app using the provided canvas element
  let app = null
  try {
    app = AttractionCursor(canvas, {
      particles: {
        attractionIntensity: 0.75,
        size: 1.5,
      },
    })
  } catch (err) {
    console.error('Failed to initialize AttractionCursor:', err)
  }

  // wire up color button if present
  const button1 = document.getElementById('colors-btn')
  if (button1 && app && app.particles) {
    button1.addEventListener('click', () => {
      if (app.particles.light1 && app.particles.light2) {
        app.particles.light1.color.set(Math.random() * 0xffffff)
        app.particles.light2.color.set(Math.random() * 0xffffff)
      }
    })
  }

  // resize handling
  window.addEventListener('resize', () => {
    setCanvasSize()
    // if the component exposes a resize method, call it
    if (app && typeof app.resize === 'function') app.resize()
  })
}
