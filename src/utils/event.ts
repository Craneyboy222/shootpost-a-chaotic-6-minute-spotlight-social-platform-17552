import { EventEmitter } from 'events';

class EventBus extends EventEmitter {
  emitEvent(event: string, data: any) {
    this.emit(event, data);
  }

  subscribe(event: string, listener: (data: any) => void) {
    this.on(event, listener);
  }

  unsubscribe(event: string, listener: (data: any) => void) {
    this.off(event, listener);
  }
}

export const eventBus = new EventBus();