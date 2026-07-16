class Progressor {
    constructor() {
        this.p = 0;

        this.listeners = {
            progress: [],
            complete: [],
            error: []
        };
    }

    emit(type, ...args) {
        for (const listener of this.listeners[type]) {
            listener(...args);
        }
    }

    mark(int) {
        this.p = int;

        this.emit("progress", this.p);

        if (this.p === 100) {
            this.emit("complete");
        }
    }

    increment(int) {
        this.mark(this.p + int);
    }

    decrement(int) {
        this.mark(this.p - int);
    }

    reset() {
        this.p = 0;
        this.offAll();
    }

    get() {
        return this.p;
    }

    onProgress(cb) {
        this.listeners.progress.push(cb);
    }

    onComplete(cb) {
        this.listeners.complete.push(cb);
    }

    onError(cb) {
        this.listeners.error.push(cb);
    }

    offProgress(cb) {
        this.listeners.progress =
            this.listeners.progress.filter(fn => fn !== cb);
    }

    offComplete(cb) {
        this.listeners.complete =
            this.listeners.complete.filter(fn => fn !== cb);
    }

    offError(cb) {
        this.listeners.error =
            this.listeners.error.filter(fn => fn !== cb);
    }

    offAll() {
        this.listeners.progress = [];
        this.listeners.complete = [];
        this.listeners.error = [];
    }
}

module.exports = Progressor;