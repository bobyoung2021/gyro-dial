// eslint-disable-next-line @typescript-eslint/no-unused-vars
import * as THREE from 'three'
import { Line2 } from 'three/examples/jsm/lines/Line2'
import { LineMaterial } from 'three/examples/jsm/lines/LineMaterial'
import { LineGeometry } from 'three/examples/jsm/lines/LineGeometry'

declare global {
    namespace JSX {
        interface IntrinsicElements {
            line2: ReactThreeFiber.Object3DNode<Line2, typeof Line2>
            lineMaterial: ReactThreeFiber.MaterialNode<LineMaterial, typeof LineMaterial>
            lineGeometry: ReactThreeFiber.BufferGeometryNode<LineGeometry, typeof LineGeometry>
        }
    }
}