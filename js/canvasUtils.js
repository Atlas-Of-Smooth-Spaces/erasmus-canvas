// Constants
const BaseSize = 10
const SizeFactor = 20

// Regular expressions
const reParantheses = /\(([^)]+)\)/
const reCurlyBracketLeft = /^\s*{\s*$/
const reCurlyBracketRight = /^\s*}\s*$/
const reEmptyLine = /^\s*$/

// SVG utility functions
function getNode(n, v) {
    n = document.createElementNS("http://www.w3.org/2000/svg", n)
    for (var p in v)
        n.setAttributeNS(null, p, v[p])
    return n
}

function getTextNode(text, v) {
    const node = getNode("g", {})
    const textNode = getNode("text", v)
    text = document.createTextNode(text)
    textNode.appendChild(text)
    node.appendChild(textNode)
    return node
}

function getImage(src, x, y, width, height, id) {
    const div = getNode("div", {
        "style": `position:absolute; top:${y.toString() + "px"};left:${x.toString() + "px"}`,
        "width": width.toString() + "px",
        "height": height.toString() + "px"
    })
    const img = getNode("image", {
        "id": id,
        "width": width,
        "height": height,
        "src": src,
        "alt": id
    })
    div.appendChild(img)
    return div
}

function getMP4Video(src, tx, ty, scx, scy, x, y, width, height, poster, id) {
    const n = getNode("g", {transform: `translate(${tx},${ty}) scale(${scx}, ${scy})`})
    const fO = getNode("foreignObject", {"x": x, "y": y, "width": width, "height": height})
    const vid = document.createElement("video")
    vid.setAttribute("id", id)
    vid.setAttribute("width", width)
    vid.setAttribute("height", height)
    vid.setAttribute("controls", "")
    if (poster) {
        vid.setAttribute("poster", poster)
    }
    vid.setAttribute("muted", "")
    vid.setAttribute("autoplay", "")
    vid.setAttribute("style", '"position: fixed; left: 0px; top: 0px;"')
    vid.setAttribute("xmlns", "http://www.w3.org/1999/xhtml")
    const sourceNode = document.createElement("source")
    sourceNode.setAttribute("src", src)
    sourceNode.setAttribute("type", "video/mp4")
    vid.appendChild(sourceNode)
    fO.appendChild(vid)
    n.appendChild(fO)
    return n
}

function getIFrame(src, tx, ty, scx, scy, x, y, width, height, id) {
    const n = getNode("g", {transform: `translate(${tx},${ty}) scale(${scx}, ${scy})`})
    const fO = getNode("foreignObject", {"x": x, "y": y, "width": width, "height": height})
    const iframe = document.createElement("iframe")
    iframe.setAttribute("id", id)
    iframe.setAttribute("width", width)
    iframe.setAttribute("height", height)
    iframe.setAttribute("style", '"position: fixed; left: 0px; top: 0px;"')
    iframe.setAttribute("xmlns", "http://www.w3.org/1999/xhtml")
    iframe.setAttribute("src", src)
    iframe.setAttribute("frameborder", "0")
    iframe.setAttribute("allowfullscreen", "")
    fO.appendChild(iframe)
    n.appendChild(fO)
    return n
}

// Text parsing functions
function parse(text) {
    let textContent = []
    let indices = {}
    let thisLevelChildren = {}
    let rows = text.split('\n')
    let level = 0
    let topic = 0
    let emptyLines = 0
    let id = ""
    let parent = ""

    for (let i = 0; i < rows.length; i++) {
        let curlyLeft = reCurlyBracketLeft.exec(rows[i])
        if (curlyLeft) {
            level++
            parent = (textContent[indices[id]].areVerbs) ?
                textContent[indices[id]].verbsBelongTo : id
            continue
        }

        let curlyRight = reCurlyBracketRight.exec(rows[i])
        if (curlyRight) {
            textContent[indices[parent]].children = thisLevelChildren[level]
            thisLevelChildren[level] = []
            parent = textContent[indices[parent]].parent
            level--
            continue
        }

        let emptyLine = reEmptyLine.exec(rows[i])
        if (emptyLine) {
            if (emptyLines == 1) topic++
            emptyLines++
            continue
        } else {
            emptyLines = 0
        }

        let match = reParantheses.exec(rows[i])
        if (match) {
            id = match[0]
            let lastId = textContent[textContent.length - 1].id
            textContent.push({
                "verbsBelongTo": lastId,
                "areVerbs": true,
                "level": level,
                "parent": parent,
                "children": [],
                "id": id,
                "text": match[0],
                "topic": topic
            })
        } else {
            id = rows[i]
            textContent.push({
                "verbsBelongTo": "",
                "areVerbs": false,
                "level": level,
                "parent": parent,
                "children": [],
                "id": id,
                "text": rows[i],
                "topic": topic
            })
        }

        if (level > 0) {
            if (thisLevelChildren[level]) {
                thisLevelChildren[level].push(id)
            } else {
                thisLevelChildren[level] = [id]
            }
        }

        indices[id] = textContent.length - 1
    }
    return textContent
}

function fillTextContent(svg, rawText, x0, y0, width, yspacing_min, yspacing_max) {
    let parsed = parse(rawText)
    let y = y0
    let x = 0

    for (let row of parsed) {
        x = x0 + Math.random() * width
        let fontSize = BaseSize + SizeFactor * (2 ** (-row.level))
        let textNode = getTextNode(
            row.text,
            {
                id: row.id,
                x: x.toString(),
                y: y.toString(),
                style: `font-style:thick; 
                    font-weight:2px; font-size:${Math.round(fontSize)}px; fill:#000000; line-height:1.25;
                    fill-opacity:1;
                    stroke:none;
                    stroke-width:0.26458332"`
            }
        )
        svg.appendChild(textNode)
        y += yspacing_min + Math.random() * (yspacing_max - yspacing_min)
    }
}


export { 
    getNode, 
    getTextNode,
    getMP4Video, 
    parse, 
    fillTextContent,
    getIFrame,
    getImage
}