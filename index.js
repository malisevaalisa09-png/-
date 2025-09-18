const canvas= document.getElementById('graphCanvas');
const ctx= canvas.getContext('2d');
const  exprInput= document.querySelector("input[placeholder]");
const xminInput= document.getElementById('xmin');
const xmaxInput= document.getElementById('xmax');
const colorInput= document.getElementById('color');
const plotBtn= document.getElementById('plot');
const clearBtn= document.getElementById('clear');
const width= canvas.width;
const height= canvas.height;
let xmin= -10;
let xmax= 10;
let ymin= -10;
let ymax= 10;
function toCanvasX(x) {
    return (x - xmin) / (xmax - xmin) * width;
}
function toCanvasY(y) {
    return height - (y - ymin) / (ymax - ymin) * height;
}function drawAxes() {
    ctx.strokeStyle= '#000';
    ctx.lineWidth= 1;
    ctx.beginPath();
    // X axis
    const y0= toCanvasY(0);
    ctx.moveTo(0, y0);
    ctx.lineTo(width, y0);
    // Y axis
    const x0= toCanvasX(0);
    ctx.moveTo(x0, 0);
    ctx.lineTo(x0, height);
    ctx.stroke();
}
function plotFunction(expr, color) {
    const step= (xmax - xmin) / width;
    ctx.strokeStyle= color;
    ctx.lineWidth= 2;
    ctx.beginPath();
    let firstPoint= true;
    for (let x= xmin; x <= xmax; x += step) {
        let y;
        try {
            y= eval(expr);
        } catch {
            alert('Invalid expression');
            return;
        }
        const cx= toCanvasX(x);
        const cy= toCanvasY(y);
        if (firstPoint) {
            ctx.moveTo(cx, cy);
            firstPoint= false;
        } else {
            ctx.lineTo(cx, cy);
        }
    }
    ctx.stroke();
}
plotBtn.addEventListener('click', () => {
    const expr= exprInput.value;
    const color= colorInput.value;
    xmin= parseFloat(xminInput.value);
    xmax= parseFloat(xmaxInput.value);
    if (isNaN(xmin) || isNaN(xmax) || xmin >= xmax) {
        alert('Invalid x-range');
        return;
    }
    ctx.clearRect(0, 0, width, height);
    drawAxes();
    plotFunction(expr, color);
});
clearBtn.addEventListener('click', () => {
    ctx.clearRect(0, 0, width, height);
    drawAxes();
});
drawAxes();