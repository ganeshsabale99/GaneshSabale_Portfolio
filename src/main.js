import $ from "jquery";
import { scrollToElement } from "./smoothScroll";
export function main() {
  let list;

  /*
   *
   *   find the inputs in login form with placeholder attribute and remove it on focus,
   *   set it back on leave
   *
   */

  let inputs = document.querySelectorAll("input[placeholder]");
  removePlaceHolder(inputs);
  let textArea = document.querySelectorAll("textArea[placeholder]");
  removePlaceHolder(textArea);

  function removePlaceHolder(field) {
    field.forEach((element) => {
      let temp_placeHolder;
      element.addEventListener("focus", function () {
        temp_placeHolder = element.getAttribute("placeholder");
        element.setAttribute("placeholder", "");
      });
      element.addEventListener("blur", function () {
        element.setAttribute("placeholder", temp_placeHolder);
      });
    });
  }

  /* this is  the custom attribute name  which value is to be changed */
  const changeMe = "--main-color";
  /* setting the color from the localStorage  by retrieving */

  /* only while the colour box (ColorContainer) is on the page */
  list = document.querySelectorAll("[data-color]");
  if (list.length) {
    document.documentElement.style.setProperty(
      changeMe,
      localStorage.getItem("accentColor")
    );
  }
  // console.log(list.length);

  for (let i = 0; i < list.length; ++i) {
    list[i].addEventListener(
      "click",
      function (e) {
        // store attribute value in localStorage
        localStorage.setItem(
          "accentColor",
          e.target.getAttribute("data-color")
        );
        // console.log("attribute value " + e.target.getAttribute('data-color'));

        // change color based on the attribute value.
        document.documentElement.style.setProperty(
          changeMe,
          e.target.getAttribute("data-color")
        );
        // console.log("My local storage value " + localStorage.getItem("accentColor"));
      },
      false
    );
  }

  // gallery filter
  $(function () {
    $(".filter").click(function () {
      $(this)
        .addClass("custom__active")
        .attr("aria-pressed", "true")
        .siblings()
        .removeClass("custom__active")
        .attr("aria-pressed", "false");
      const cards = $(".card-holder").find("article").stop(true, true);
      cards.not($(this).data("filter")).hide();
      cards.filter($(this).data("filter")).fadeIn(400);
    });
  });

  /* side icon */
  const showColors = (open) => {
    $("#color-container").toggleClass("show", open);
    $(".color-toggler").attr("aria-expanded", String(open));
  };
  $(".color-toggler").on("click", function () {
    showColors(!$("#color-container").hasClass("show"));
    $("#navbarSupportedContent.show").collapse("hide");
  });
  // a touch or click anywhere else closes the panel
  $(document).on("pointerdown", function (e) {
    if (!$(e.target).closest("#color-container, .color-toggler").length) showColors(false);
  });

  // scroll spy
  $("body").scrollspy({
    target: "#navbar",
  });

  // on phones, choosing a link closes the menu, even while it is still opening
  $("#navbar a").on("click", function () {
    const menu = $("#navbarSupportedContent");
    if (menu.hasClass("show")) {
      menu.collapse("hide");
    } else if (menu.hasClass("collapsing") && $(".menu-button").attr("aria-expanded") === "true") {
      menu.one("shown.bs.collapse", () => menu.collapse("hide"));
    }
  });

  // Add smooth scrolling
  $("#navbar a, .hero-info__actions a:not([download])").on("click", function (e) {
    // Check for a hash value
    if (this.hash !== "") {
      // Prevent default behavior
      e.preventDefault();

      scrollToElement($(this.hash)[0]);
      window.history.pushState(null, "", this.hash);
    }
  });
}
