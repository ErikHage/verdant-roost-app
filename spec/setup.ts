import { enableAutoUnmount } from '@vue/test-utils';

// Vuetify components observe their size, which jsdom doesn't implement
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}

globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;

// Vuetify 4's overlays (dialogs, menus, tooltips) follow the visual viewport, which jsdom doesn't
// implement. This one is the window, never zoomed or scrolled
class VisualViewportStub extends EventTarget {
  get width() {
    return window.innerWidth;
  }
  get height() {
    return window.innerHeight;
  }
  offsetLeft = 0;
  offsetTop = 0;
  pageLeft = 0;
  pageTop = 0;
  scale = 1;
}

globalThis.visualViewport ??= new VisualViewportStub() as unknown as VisualViewport;

// As index.html does, so FrAppShell names the window as it does in the browser: after this, not
// after its own title
document.title = 'Erik Hage';

// Overlays render into document.body, so a wrapper left mounted would leave them behind for the
// next test
enableAutoUnmount(afterEach);
