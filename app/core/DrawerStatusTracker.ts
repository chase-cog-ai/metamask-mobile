'use strict';

// eslint-disable-next-line import/no-nodejs-modules
import { EventEmitter } from 'events';
const hub = new EventEmitter();

class DrawerStatusTracker {
  open = false;
  setStatus(status: string) {
    if (status === 'open') {
      this.open = true;
    } else {
      this.open = false;
    }

    hub.emit(`drawer::${status}`);
  }
}

let instance: DrawerStatusTracker | null = null;

const SharedDrawerStatusTracker = {
  init: () => {
    instance = new DrawerStatusTracker();
  },
  setStatus: (status: string) => {
    // TODO(ts-migration): init() must be called first; non-null assertion kept from the JS behavior
    // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
    instance!.setStatus(status);
  },
  // eslint-disable-next-line @typescript-eslint/no-non-null-assertion
  getStatus: () => (instance!.open ? 'open' : 'closed'),
  hub,
};

export default SharedDrawerStatusTracker;
