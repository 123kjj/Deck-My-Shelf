document.addEventListener("DOMContentLoaded", () => {

    // PAGE NAVIGATION
    const homePage = document.getElementById("homePage");
    const shelfPage = document.getElementById("shelfPage");
    const createBtn = document.getElementById("createBtn");
    const homeBtn = document.getElementById("homeBtn");
    const shareBtn = document.getElementById("shareBtn");
  
    createBtn.addEventListener("click", () => {
      homePage.classList.add("hidden");
      shelfPage.classList.remove("hidden");
    });
  
    homeBtn.addEventListener("click", () => {
      shelfPage.classList.add("hidden");
      homePage.classList.remove("hidden");
    });
  
    shareBtn.addEventListener("click", () => {
      alert("Share feature coming soon!");
    });
  
    // TOY TRAY & PLACEMENT
    const tray = document.getElementById("toyTray");
    const shelfArea = document.getElementById("shelfArea");
  
    const toyTotal = 12;
    let placedCount = 0;
  
    const perRow = 4;       
    const gapX = 70;        
    const gapY = 100;       
    const trayOffsetY = 50; 
  
    // CREATE TOYS IN TRAY
    for (let i = 1; i <= toyTotal; i++) {
      const toy = document.createElement("img");
      toy.src = `assets/${i}item.png`;
      toy.className = "toy";
      toy.style.top = trayOffsetY + "px";
  
      toy.addEventListener("click", () => placeToy(i));
      tray.appendChild(toy);
    }
  
    // PLACE TOY ON SHELF
    function placeToy(i) {
      const row = Math.floor(placedCount / perRow);
      const col = placedCount % perRow;
  
      const x = col * gapX;
      const y = row * gapY;
  
      const newToy = document.createElement("img");
      newToy.src = `assets/${i}item.png`;
      newToy.className = "toyPlaced";
      newToy.style.left = x + "px";
      newToy.style.top = (y - 25 + 50) + "px"; // moved down 50px
      newToy.style.width = "105px";       
  
      shelfArea.appendChild(newToy);
      makeDraggable(newToy);
  
      newToy.addEventListener("dblclick", () => {
        newToy.remove();
        placedCount--;
      });
  
      placedCount++;
    }
  
    // MAKE TOYS DRAGGABLE (TOUCH)
    function makeDraggable(el) {
      let offsetX = 0;
      let offsetY = 0;
  
      el.addEventListener("touchstart", (e) => {
        const touch = e.touches[0];
        offsetX = touch.clientX - el.offsetLeft;
        offsetY = touch.clientY - el.offsetTop;
      });
  
      el.addEventListener("touchmove", (e) => {
        e.preventDefault();
        const touch = e.touches[0];
        el.style.left = (touch.clientX - offsetX) + "px";
        el.style.top = (touch.clientY - offsetY) + "px";
      });
    }
  
  });
  