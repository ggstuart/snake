export class SnakeGame {
    constructor(parent) {
        this.canvas = document.createElement("canvas");;
        this.ctx = this.canvas.getContext("2d");
        parent.append(this.canvas);

        window.addEventListener("resize", this.resize.bind(this));
        window.dispatchEvent(new Event('resize'));
        window.addEventListener('keydown', this.keydown.bind(this));
        window.addEventListener('keyup', this.keyup.bind(this));
        this.previousTimestamp;
        this.food = [];
        this.keys = {
            ArrowUp: false,
            ArrowDown: false,
            ArrowLeft: false,
            ArrowRight: false
        }
        setInterval(this.spawnFood.bind(this), 10000);
    }

    resize() {
        this.canvas.width = document.body.clientWidth;
        this.canvas.height = document.body.clientHeight;
        this.grid = 10;
        this.gridMax = Math.min(this.canvas.width, this.canvas.height) / 10;
        this.snake = new Snake(this.grid, this.gridMax);
    }

    spawnFood() {
        if(food.length == 1) return;
        const food = new Food(Math.floor(Math.random() * this.gridMax), Math.floor(Math.random() * this.gridMax), this.grid);
        this.food.push(food);
    }

    keydown(ev) {
        this.keys[ev.key] = true;
    }
    keyup(ev) {
        this.keys[ev.key] = false;        
    }

    get x() {
        return this.keys.ArrowRight - this.keys.ArrowLeft
    }

    get y() {
        return this.keys.ArrowDown - this.keys.ArrowUp
    }

    update() {
        console.log(this.keys);
        
        this.snake.velocity.x = this.x;
        this.snake.velocity.y = this.y;
        this.snake.update(this.elapsed);
    }

    draw() {
        this.snake.draw(this.ctx);
        for(const f of this.food) f.draw(this.ctx);
    }

    animate(ts) {
        this.elapsed = ts - this.previousTimestamp || 0;
        this.previousTimestamp = ts;
        this.ctx.reset();
        this.update();
        this.draw();
        window.requestAnimationFrame(this.animate.bind(this));
    }
}


class Food {
    constructor(x, y, grid) {
        this.x = x;
        this.y = y;
        this.grid = grid;
    }

    draw(ctx) {
        ctx.save();
        ctx.fillStyle = "green";
        ctx.fillRect(this.x * this.grid, this.y * this.grid, this.grid, this.grid);
        ctx.restore();
    }
}

class Snake {
    constructor(grid, gridMax) {
        this.grid = grid;
        this.gridMax = gridMax;
        this.head = {x: 0, y: 0};
        this.body = [];
        this.velocity = {x: 1, y: 0};
    }

    update() {
        this.head.x += this.velocity.x;
        this.head.y += this.velocity.y;
        this.head.x %= this.gridMax;
        this.head.y %= this.gridMax;
    }

    draw(ctx) {
        ctx.fillRect(this.head.x * this.grid, this.head.y * this.grid, this.grid, this.grid);
    }

}