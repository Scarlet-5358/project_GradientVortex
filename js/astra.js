// class of JS
class Star {
    constructor(x, y, vx, vy) {    // initalize of star
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
    }

    outOfRange() {  // check if star out of range
        return this.x < 0 || this.y < 0 
        || this.x > canvas_width || this.y > canvas_height;
    }

    static randomCreate(min, max, r, ctx) { // random create a Star
        let star = new Star();
        star.vx = randomRange(min, max);
        star.vy = randomRange(min, max);
        const matrix = ctx.getTransform();
        const originX = matrix.e; // delatX
        const originY = matrix.f; // deltaY
        star.x = originX + randomRange(-r, r);
        star.y = originY + randomRange(-r, r);
        return star;
    }

    update(deltaTime) { // update position each frame
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;
    }

    draw(ctx) {
        ctx.fillStyle = "gray";
        ctx.beginPath();
        const r = 1;
        ctx.arc(this.x, this.y, r, 0, Math.PI * 2);
        ctx.fill();
    }
}

// array of Star
class Astra {
    constructor(num, min, max, r, ctx) {
        this.astra = [];
        this.minv = min;
        this.maxv = max;
        this.range = r;
        for(let i = 0; i < num; i++) {
            this.astra[i] = Star.randomCreate(min, max, r, ctx);
        }        
    }

    updateAstra(deltaTime, ctx) {
        for (let i = 0; i < this.astra.length; ++i) {
            if (this.astra[i].outOfRange()) {    // refresh
                this.astra[i] = Star.randomCreate(this.minv,  this.maxv, this.range, ctx);
            }
            this.astra[i].update(deltaTime);
        }
    }

    drawAstra(ctx) {
        ctx.save();
        ctx.resetTransform();
        for (let i = 0; i < this.astra.length; ++i) {
            this.astra[i].draw(ctx);
        }
        ctx.restore();
    }
}

function randomRange(min, max) {    // generate a random number
    return min + (max - min) * Math.random();
}