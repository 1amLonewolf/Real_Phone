// Setup for Node.js environment before requiring jsdom
const { TextEncoder, TextDecoder } = require('util');
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;

const { JSDOM } = require('jsdom');

describe('Real Phone App', () => {
  let dom;
  let document;
  let window;
  let initializeCart, initializeSmoothScroll;

  beforeEach(() => {
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <body>
          <span class="cart-count">0</span>
          <button class="add-to-cart">Add to Cart</button>
          <button class="add-to-cart">Add to Cart</button>
          <a href="#test">Link</a>
        </body>
      </html>
    `, { runScripts: 'dangerously', resources: 'usable' });
    
    document = dom.window.document;
    window = dom.window;
    
    // Set globals for the module to access
    global.document = document;
    global.window = window;
    global.HTMLButtonElement = window.HTMLButtonElement;
    global.HTMLElement = window.HTMLElement;
    global.Event = window.Event;
    global.setTimeout = jest.setTimeout;
    global.clearTimeout = jest.clearTimeout;
    
    // Import the functions after setting up the DOM
    const appModule = require('../src/app.js');
    initializeCart = appModule.initializeCart;
    initializeSmoothScroll = appModule.initializeSmoothScroll;
  });

  describe('initializeCart', () => {
    test('should initialize cart functionality', () => {
      const result = initializeCart();
      
      expect(result.addToCartButtons).toBeDefined();
      expect(result.cartCount).toBeDefined();
    });

    test('should update cart count when add to cart button is clicked', () => {
      // Set up DOM elements
      const addToCartButtons = document.querySelectorAll('.add-to-cart');
      const cartCount = document.querySelector('.cart-count');
      
      // Initially cart count should be 0
      expect(cartCount.textContent).toBe('0');
      
      // Call initializeCart function to add event listeners
      initializeCart();
      
      // Click first button - need to wait for the event to be processed
      addToCartButtons[0].click();
      
      // Check that the count has updated
      expect(cartCount.textContent).toBe('1');
      
      // Click second button
      addToCartButtons[1].click();
      expect(cartCount.textContent).toBe('2');
    });
  });

  describe('initializeSmoothScroll', () => {
    test('should initialize smooth scroll functionality', () => {
      // Mock the scrollIntoView method
      const originalScrollIntoView = window.HTMLElement.prototype.scrollIntoView;
      window.HTMLElement.prototype.scrollIntoView = jest.fn();
      
      // Call initializeSmoothScroll to add event listeners
      initializeSmoothScroll();
      
      const anchor = document.querySelector('a[href="#test"]');
      const event = new dom.window.Event('click');
      // Prevent default behavior for the test
      jest.spyOn(event, 'preventDefault');
      anchor.dispatchEvent(event);
      
      // Check if preventDefault was called on the event
      expect(event.preventDefault).toHaveBeenCalled();
      
      // Restore original method
      window.HTMLElement.prototype.scrollIntoView = originalScrollIntoView;
    });
  });
});
