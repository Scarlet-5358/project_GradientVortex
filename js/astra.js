// class of JS
class Star {
    constructor(x, y, vx, vy, r) {    // initalize of star
        this.startx = x;    // start position,to caculate move dist
        this.starty = y;
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.route = r;
    }

    outOfRange() {  // check if star out of range
        return this.x < 0 || this.y < 0 
        || this.x > canvas_width || this.y > canvas_height;
    }

    static randomCreate(sp_min, sp_max, r_min, r_max, range, ctx) { // random create a Star
        let star = new Star();
        // use circle to create vector
        const angle = randomRange(0, 2*Math.PI);
        const speed = randomRange(sp_min, sp_max);
        star.vx = Math.cos(angle) * speed;
        star.vy = Math.sin(angle) * speed;
        const matrix = ctx.getTransform();
        const originX = matrix.e; // delatX
        const originY = matrix.f; // deltaY
        const offset = randomRange(0, range);
        star.x = originX + Math.cos(angle) * offset;
        star.y = originY + Math.sin(angle) * offset;
        star.route = randomRange(r_min, r_max);
        return star;
    }

    update(deltaTime) { // update position each frame
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;
    }

    draw(ctx) {
        ctx.fillStyle = "gray";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.route, 0, Math.PI * 2);
        ctx.fill();
    }
}

// array of Star
class Astra {
    constructor(num, min, max, rmin, rmax, r, ctx) {
        this.astra = [];
        this.minv = min;
        this.maxv = max;
        this.minr = rmin;
        this.maxr = rmax;
        this.range = r;
        for(let i = 0; i < num; i++) {
            this.astra[i] = Star.randomCreate(min, max, rmin, rmax, r, ctx);
        }        
    }

    updateAstra(deltaTime, ctx) {
        for (let i = 0; i < this.astra.length; ++i) {
            if (this.astra[i].outOfRange()) {    // refresh
                this.astra[i] = Star.randomCreate(
                    this.minv,  this.maxv, this.minr, this.maxr, this.range, ctx);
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

const astra_num = 50;
const astra_speed_min = 20;
const astra_speed_max = 200;
const astra_offset_range = 50;
const astra_route_min = 0.2;
const astra_route_max = 1.3;