import {
    getNode,
    getTextNode,
    getImage,
    getMP4Video,
    getIFrame,
    fillTextContent,
    parse
} from './canvasUtils.js'

import {
    positions
} from './erasmusCanvasPositions.js'

// Modal setup
window.onload = function() {
    const modal = document.getElementById('modal')
    modal.style.display = 'flex'

    setTimeout(function() {
        modal.style.display = 'none'
    }, 5000)
}

// Canvas setup
const canvas = document.getElementById("canvas")
const root = document.getElementById("root")
const playState = {}

// Add elements to canvas
for (const item of positions) {
    try {
        if (item.type == "iframe") {
            canvas.appendChild(getIFrame(
                item.url, "0", "0", "1.0", "1.0",
                item.x.toString(), item.y.toString(),
                item.width.toString(), item.height.toString(),
                item.id
            ))
        } else if (item.type == "video") {
            if (item.preProduction) {
                if (item.url.startsWith("erasmus/VideosNullspaceSketches/Nullspace")) {
                    item.url = "erasmus/VideosNullspaceSketches/Nullspace double pendulum 2.mp4"
                }
            }
            playState[item.id] = false
            canvas.appendChild(getMP4Video(
                item.url, "0", "0", "1.0", "1.0",
                item.x.toString(), item.y.toString(),
                item.width.toString(), item.height.toString(),
                item.poster, item.id
            ))
        } else if (item.type == 'image') {
            root.appendChild(getImage(
                item.url,
                item.x.toString(), item.y.toString(),
                item.width.toString(), item.height.toString(),
                item.id
            ))
        }
    } catch (err) {
        console.error(err)
    }
}

// Setup video click handlers
for (const item of positions) {
    try {
        const element = document.getElementById(item.id)
        if (element && item.type == "video") {
            element.pause()
            element.addEventListener("click", () => {
                if (playState[item.id]) {
                    element.pause()
                    playState[item.id] = false
                } else {
                    element.play()
                    playState[item.id] = true
                }
            })
        }
    } catch (err) {
        console.error(err)
    }
}
