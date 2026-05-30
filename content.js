"use strict";

console.log("🔴 Roblox IP Spoofer loaded!");

(function() {
  // Create UI in isolated shadow DOM to prevent CSS conflicts
  function createUI() {
    // Create container
    const container = document.createElement('div');
    container.id = 'roblox-spoofer-container';
    document.body.appendChild(container);
    
    // Use shadow DOM to isolate styles
    const shadow = container.attachShadow({mode: 'closed'});
    
    const uiHTML = `
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        #ui {
          position: fixed;
          bottom: 20px;
          right: 20px;
          width: 180px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 8px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.2);
          z-index: 2147483647;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
          color: white;
          font-size: 11px;
        }
        #header {
          padding: 8px 10px;
          background: rgba(0,0,0,0.15);
          border-radius: 8px 8px 0 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          cursor: move;
        }
        #title {
          font-size: 11px;
          font-weight: 600;
        }
        #close-btn {
          background: rgba(255,255,255,0.15);
          border: none;
          color: white;
          width: 18px;
          height: 18px;
          border-radius: 3px;
          cursor: pointer;
          font-size: 14px;
          line-height: 1;
        }
        #close-btn:hover {
          background: rgba(255,255,255,0.25);
        }
        #body {
          padding: 10px;
        }
        #credit {
          font-size: 8px;
          opacity: 0.6;
          text-align: center;
          margin-bottom: 8px;
        }
        #status {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 10px;
        }
        .active {
          color: #51cf66;
        }
      </style>
      <div id="ui">
        <div id="header">
          <div id="title">IP Spoofer</div>
          <button id="close-btn">×</button>
        </div>
        <div id="body">
          <div id="credit">Kevin & Isuki</div>
          <div id="status">
            <span>Status:</span>
            <span class="active">● Active</span>
          </div>
        </div>
      </div>
    `;
    
    shadow.innerHTML = uiHTML;
    
    // Close button functionality
    const closeBtn = shadow.querySelector('#close-btn');
    const ui = shadow.querySelector('#ui');
    
    if (closeBtn && ui) {
      closeBtn.addEventListener('click', () => {
        ui.style.display = 'none';
      });
    }
  }
  
  // Wait for page load then create UI
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', createUI);
  } else {
    setTimeout(createUI, 1000);
  }
  
})();
