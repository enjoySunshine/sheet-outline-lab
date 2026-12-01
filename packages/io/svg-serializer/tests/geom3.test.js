const test = require('ava')

const { primitives, transforms } = require('@jscad/modeling')

const serializer = require('../index.js')

// The SVG of a 3D geometry is the top view (projection on the X/Y plane).
// The height (Z) is not part of the image, only the length (X) and width (Y).

test('serialize 3D geometries (top view) to svg', (t) => {
  // box with sides 20, 10 and 4, centered on the origin
  const box1 = primitives.cuboid({ center: [0, 0, 0], size: [20, 10, 4] })
  const observed1 = serializer.serialize({}, box1)
  t.deepEqual([expected1], observed1)

  // the same box, moved to center [30, 40, 5]
  const box2 = transforms.translate([30, 40, 5], primitives.cuboid({ center: [0, 0, 0], size: [20, 10, 4] }))
  const observed2 = serializer.serialize({}, box2)
  t.deepEqual([expected1], observed2)

  // box with sides 8, 6 and 2, centered on the origin
  const box3 = primitives.cuboid({ center: [0, 0, 0], size: [8, 6, 2] })
  const observed3 = serializer.serialize({}, box3)
  t.deepEqual([expected3], observed3)
})

test('serialize 2D and 3D geometries to svg', (t) => {
  // a 3D geometry is serialized as its top view, alongside the plain 2D geometries
  const box1 = primitives.cuboid({ center: [0, 0, 0], size: [20, 10, 4] })
  const rectangle = primitives.rectangle({ size: [10, 20] })

  const observed = serializer.serialize({}, box1, rectangle)
  t.deepEqual([expected4], observed)
})

const header = `<?xml version="1.0" encoding="UTF-8"?>
<!-- Created by JSCAD SVG Serializer -->
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1 Tiny//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11-tiny.dtd">`

const expected1 = `${header}
<svg width="20mm" height="10mm" viewBox="0 0 20 10" fill="none" fill-rule="evenodd" stroke-width="0.1px" version="1.1" baseProfile="tiny" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <g>
    <path fill="black" d="M0 10L20 10L20 0L0 0L0 10"/>
  </g>
</svg>
`

const expected3 = `${header}
<svg width="8mm" height="6mm" viewBox="0 0 8 6" fill="none" fill-rule="evenodd" stroke-width="0.1px" version="1.1" baseProfile="tiny" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <g>
    <path fill="black" d="M0 6L8 6L8 0L0 0L0 6"/>
  </g>
</svg>
`

const expected4 = `${header}
<svg width="20mm" height="20mm" viewBox="0 0 20 20" fill="none" fill-rule="evenodd" stroke-width="0.1px" version="1.1" baseProfile="tiny" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
  <g>
    <path fill="black" d="M0 15L20 15L20 5L0 5L0 15"/>
  </g>
  <g>
    <path fill="black" d="M5 20L15 20L15 0L5 0L5 20"/>
  </g>
</svg>
`
