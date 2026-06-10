{

  // 変数宣言
  // ハンバーガーメニューの要素
  const hamburgerMenu = document.querySelector(".hamburger-menu");

  // ハンバーガーメニューがクリックされた時に表示されるメニュー画面の要素
  const navi = document.getElementById("hamburger-navigation");

  // ハンバーガーメニュー内の各セクションの要素
  const hamburgerMenuSections = document.querySelectorAll(".hamburger-menu-section");


  // クリックした時の処理
  hamburgerMenu.addEventListener('click',function(){
    hamburgerMenu.classList.toggle("active");
    navi.classList.toggle('active');
  });

  // 開いていたハンバーガーメニューを閉じる
  hamburgerMenuSections.forEach((hamburgerMenuSection) => {
    hamburgerMenuSection.addEventListener('click',function(){
      hamburgerMenu.classList.remove("active");
      navi.classList.remove("active");
    });
  });

}