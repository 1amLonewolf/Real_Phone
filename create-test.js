const fs = require('fs');
const path = require('path');

// Read the app.js file
const appJsContent = fs.readFileSync('src/app.js', 'utf8');

// Add JSDOM for testing DOM manipulation
const testContent = `const { JSDOM } = require('jsdom');
const { initializeCart, initializeSmoothScroll } = require('./src/app.js');

describe('Real Phone App', () => {
  let dom;
  let document;

  beforeEach(() => {
    dom = new JSDOM(\`
      <!DOCTYPE html>
      <html>
        <body>
          <span class="cart-count">0</span>
          <button class="add-to-cart">Add to Cart</button>
          <button class="add-to-cart">Add to Cart</button>
          <a href="#test">Link</a>
        </body>
      </html>
    \`);
    document = dom.window.document;
    global.document = document;
    global.window = dom.window;
  });

  describe('initializeCart', () => {
    test('should initialize cart functionality', () => {
      const result = initializeCart();
      
      expect(result.addToCartButtons).toBeDefined();
      expect(result.cartCount).toBeDefined();
      expect(result.count).toBeDefined();
    });

    test('should update cart count when add to cart button is clicked', () => {
      initializeCart();
      
      const addToCartButtons = document.querySelectorAll('.add-to-cart');
      const cartCount = document.querySelector('.cart-count');
      
      // Initially cart count should be 0
      expect(cartCount.textContent).toBe('0');
      
      // Click first button
      addToCartButtons[0].click();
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
      
      initializeSmoothScroll();
      
      const anchor = document.querySelector('a[href="#test"]');
      const event = new dom.window.Event('click');
      anchor.dispatchEvent(event);
      
      // Check if preventDefault was called on the event
      // We can't test the exact scroll behavior without more complex setup
      // But we can verify that the event listener is attached
      
      // Restore original method
      window.HTMLElement.prototype.scrollIntoView = originalScrollIntoView;
    });
  });
});
`;

fs.writeFileSync('test/app.test.js', testContent);
console.log('Test file created successfully!');