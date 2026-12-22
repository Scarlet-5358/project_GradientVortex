// class of JS
class Star {
    constructor(x, y, vx, vy, r, rgba) {    // initalize of star
        this.startx = x;    // start position,to caculate move dist
        this.starty = y;
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.route = r;
        this.rgba = rgba;     // color
    }

    outOfRange() {  // check if star out of range
        return this.x < 0 || this.y < 0 
        || this.x > canvas_width || this.y > canvas_height;
    }

    getDist() { // get dist with start
        return Math.hypot((this.x - this.startx),
            (this.y - this.starty));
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
        star.startx = star.x;    // start position,to caculate move dist
        star.starty = star.y;
        star.route = randomRange(r_min, r_max);
        star.color = [155,155,155,150];
        return star;
    }

    update(deltaTime) { // update position each frame
        const dist = this.getDist();
        const t = Math.min(dist / (square_size_max - square_size_min), 1);
        this.vx *= Math.max(dist/square_size_max, 1 + deltaTime);
        this.vy *= Math.max(dist/square_size_max, 1 + deltaTime);
        this.x += this.vx * deltaTime;
        this.y += this.vy * deltaTime;
        const r = Math.round(lerp(astra_rgba_start[0], astra_rgba_end[0], t));
        const g = Math.round(lerp(astra_rgba_start[1], astra_rgba_end[1], t));
        const b = Math.round(lerp(astra_rgba_start[2], astra_rgba_end[2], t));
        const a = lerp(astra_rgba_start[3], astra_rgba_end[3], t);

        this.color = [r,g,b,a];
 

    }

    draw(ctx) {
        ctx.fillStyle = `rgba(${this.color[0]}, ${this.color[1]}, 
        ${this.color[2]}, ${this.color[3]})`;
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

const astra_num = 120;
const astra_speed_min = 20;
const astra_speed_max = 200;
const astra_offset_range = 50;
const astra_route_min = 0.2;
const astra_route_max = 1.3;
const astra_rgba_start = [255, 90, 140, 0.3];
const astra_rgba_end = [80, 180, 255, 0.95];