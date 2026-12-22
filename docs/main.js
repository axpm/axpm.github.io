"use strict";
(self["webpackChunkWebCVtemplate"] = self["webpackChunkWebCVtemplate"] || []).push([["main"],{

/***/ 158:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppRoutingModule": () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);



const routes = [];
class AppRoutingModule {}
AppRoutingModule.ɵfac = function AppRoutingModule_Factory(t) {
  return new (t || AppRoutingModule)();
};
AppRoutingModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineNgModule"]({
  type: AppRoutingModule
});
AppRoutingModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineInjector"]({
  imports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterModule.forRoot(routes), _angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterModule]
});
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsetNgModuleScope"](AppRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterModule]
  });
})();

/***/ }),

/***/ 5041:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppComponent": () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/router */ 4793);
/* harmony import */ var _frontpage_frontpage_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./frontpage/frontpage.component */ 7563);
/* harmony import */ var _experience_section_experience_section_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./experience-section/experience-section.component */ 6877);
/* harmony import */ var _info_section_info_section_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./info-section/info-section.component */ 1127);
/* harmony import */ var _proyect_section_proyect_section_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./proyect-section/proyect-section.component */ 6491);
/* harmony import */ var _language_selector_language_selector_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./language-selector/language-selector.component */ 3626);
/* harmony import */ var _menu_menu_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./menu/menu.component */ 1105);
/* harmony import */ var _footer_footer_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./footer/footer.component */ 970);
/* harmony import */ var _proyect_detail_proyect_detail_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./proyect-detail/proyect-detail.component */ 4015);










class AppComponent {
  constructor() {
    this.title = 'Alejandro Prieto Macías | AI & Data Engineer';
    this.language = "es-ES";
    this.selectedProjectId = null;
  }
  selectLanguage(language) {
    this.language = language;
  }
}
AppComponent.ɵfac = function AppComponent_Factory(t) {
  return new (t || AppComponent)();
};
AppComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
  type: AppComponent,
  selectors: [["app-root"]],
  decls: 45,
  vars: 9,
  consts: [[1, "main_page"], [3, "language"], [3, "current_language", "change_language"], ["aria-hidden", "true", 1, "signal-strip"], [1, "signal-strip__track"], [3, "language", "openProject"], [3, "language", "projectId", "close"]],
  template: function AppComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 0);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "app-menu", 1);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](2, "app-language-selector", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("change_language", function AppComponent_Template_app_language_selector_change_language_2_listener($event) {
        return ctx.selectLanguage($event);
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "main");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](4, "app-frontpage", 1);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "div", 3)(6, "div", 4)(7, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8, "LLM ");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10, "\u2733");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11, " RAG ");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13, "\u2733");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](14, " CLOUD DATA ");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](15, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](16, "\u2733");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](17, " AGENT SYSTEMS ");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](18, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](19, "\u2733");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](20, " PYTHON ");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](21, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](22, "\u2733");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](23, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](24, "LLM ");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](25, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](26, "\u2733");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](27, " RAG ");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](28, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](29, "\u2733");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](30, " CLOUD DATA ");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](31, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](32, "\u2733");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](33, " AGENT SYSTEMS ");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](34, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](35, "\u2733");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](36, " PYTHON ");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](37, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](38, "\u2733");
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](39, "app-experience-section", 1)(40, "app-info-section", 1);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](41, "app-proyect-section", 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("openProject", function AppComponent_Template_app_proyect_section_openProject_41_listener($event) {
        return ctx.selectedProjectId = $event;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](42, "app-proyect-detail", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("close", function AppComponent_Template_app_proyect_detail_close_42_listener() {
        return ctx.selectedProjectId = null;
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](43, "app-footer", 1);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](44, "router-outlet");
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("language", ctx.language);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("current_language", ctx.language);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("language", ctx.language);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](35);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("language", ctx.language);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("language", ctx.language);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("language", ctx.language);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("language", ctx.language)("projectId", ctx.selectedProjectId);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("language", ctx.language);
    }
  },
  dependencies: [_angular_router__WEBPACK_IMPORTED_MODULE_9__.RouterOutlet, _frontpage_frontpage_component__WEBPACK_IMPORTED_MODULE_0__.FrontpageComponent, _experience_section_experience_section_component__WEBPACK_IMPORTED_MODULE_1__.ExperienceSectionComponent, _info_section_info_section_component__WEBPACK_IMPORTED_MODULE_2__.InfoSectionComponent, _proyect_section_proyect_section_component__WEBPACK_IMPORTED_MODULE_3__.ProyectSectionComponent, _language_selector_language_selector_component__WEBPACK_IMPORTED_MODULE_4__.LanguageSelectorComponent, _menu_menu_component__WEBPACK_IMPORTED_MODULE_5__.MenuComponent, _footer_footer_component__WEBPACK_IMPORTED_MODULE_6__.FooterComponent, _proyect_detail_proyect_detail_component__WEBPACK_IMPORTED_MODULE_7__.ProyectDetailComponent],
  styles: [".main_page[_ngcontent-%COMP%] {\n  width: 100%;\n  overflow: hidden;\n}\n\n.signal-strip[_ngcontent-%COMP%] {\n  overflow: hidden;\n  padding: 1.4rem 0;\n  background: #191817;\n  color: #fffdf7;\n  white-space: nowrap;\n}\n.signal-strip__track[_ngcontent-%COMP%] {\n  display: flex;\n  width: max-content;\n  animation: _ngcontent-%COMP%_ticker-scroll 35s linear infinite;\n}\n.signal-strip[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding-right: 2rem;\n  font-size: 1.2rem;\n  font-weight: 900;\n  letter-spacing: 0.16em;\n}\n.signal-strip[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  padding: 0 1.5rem;\n  color: #e51f26;\n  font-style: normal;\n}\n.signal-strip[_ngcontent-%COMP%]:hover   .signal-strip__track[_ngcontent-%COMP%] {\n  animation-play-state: paused;\n}\n\n@keyframes _ngcontent-%COMP%_ticker-scroll {\n  to {\n    transform: translateX(-50%);\n  }\n}\n@media (prefers-reduced-motion: reduce) {\n  .signal-strip__track[_ngcontent-%COMP%] {\n    animation: none;\n  }\n}"]
});

/***/ }),

/***/ 6747:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppModule": () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/platform-browser */ 1481);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app-routing.module */ 158);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app.component */ 5041);
/* harmony import */ var _frontpage_frontpage_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./frontpage/frontpage.component */ 7563);
/* harmony import */ var _experience_section_experience_section_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./experience-section/experience-section.component */ 6877);
/* harmony import */ var _info_section_info_section_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./info-section/info-section.component */ 1127);
/* harmony import */ var _proyect_section_proyect_section_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./proyect-section/proyect-section.component */ 6491);
/* harmony import */ var _proyect_proyect_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./proyect/proyect.component */ 5441);
/* harmony import */ var _contact_section_contact_section_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./contact-section/contact-section.component */ 105);
/* harmony import */ var _language_selector_language_selector_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./language-selector/language-selector.component */ 3626);
/* harmony import */ var _menu_menu_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./menu/menu.component */ 1105);
/* harmony import */ var _footer_footer_component__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./footer/footer.component */ 970);
/* harmony import */ var _button_button_component__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./button/button.component */ 355);
/* harmony import */ var _proyect_detail_proyect_detail_component__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./proyect-detail/proyect-detail.component */ 4015);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 4650);















class AppModule {}
AppModule.ɵfac = function AppModule_Factory(t) {
  return new (t || AppModule)();
};
AppModule.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineNgModule"]({
  type: AppModule,
  bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_1__.AppComponent]
});
AppModule.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵdefineInjector"]({
  imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_14__.BrowserModule, _app_routing_module__WEBPACK_IMPORTED_MODULE_0__.AppRoutingModule]
});
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_13__["ɵɵsetNgModuleScope"](AppModule, {
    declarations: [_app_component__WEBPACK_IMPORTED_MODULE_1__.AppComponent, _frontpage_frontpage_component__WEBPACK_IMPORTED_MODULE_2__.FrontpageComponent, _experience_section_experience_section_component__WEBPACK_IMPORTED_MODULE_3__.ExperienceSectionComponent, _info_section_info_section_component__WEBPACK_IMPORTED_MODULE_4__.InfoSectionComponent, _proyect_section_proyect_section_component__WEBPACK_IMPORTED_MODULE_5__.ProyectSectionComponent, _proyect_proyect_component__WEBPACK_IMPORTED_MODULE_6__.ProyectComponent, _contact_section_contact_section_component__WEBPACK_IMPORTED_MODULE_7__.ContactSectionComponent, _language_selector_language_selector_component__WEBPACK_IMPORTED_MODULE_8__.LanguageSelectorComponent, _menu_menu_component__WEBPACK_IMPORTED_MODULE_9__.MenuComponent, _footer_footer_component__WEBPACK_IMPORTED_MODULE_10__.FooterComponent, _button_button_component__WEBPACK_IMPORTED_MODULE_11__.ButtonComponent, _proyect_detail_proyect_detail_component__WEBPACK_IMPORTED_MODULE_12__.ProyectDetailComponent],
    imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_14__.BrowserModule, _app_routing_module__WEBPACK_IMPORTED_MODULE_0__.AppRoutingModule]
  });
})();

/***/ }),

/***/ 355:
/*!********************************************!*\
  !*** ./src/app/button/button.component.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ButtonComponent": () => (/* binding */ ButtonComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 6895);


function ButtonComponent_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r0.text, " ");
  }
}
function ButtonComponent_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r1.text, " ");
  }
}
function ButtonComponent_div_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 6)(1, "a", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("href", ctx_r2.link, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r2.text, " ");
  }
}
function ButtonComponent_div_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 8)(1, "div", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](3, "a", 10)(4, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](5, "img", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleMapInterpolate1"]("--color:", ctx_r3.color, ";");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx_r3.text);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("href", ctx_r3.link, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpropertyInterpolate"]("src", ctx_r3.img, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpropertyInterpolate"]("alt", ctx_r3.text);
  }
}
function ButtonComponent_div_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3, "\u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r4.text, " ");
  }
}
function ButtonComponent_div_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 13)(1, "a", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](2, "link text");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5, "\u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r5.text, " ");
  }
}
function ButtonComponent_div_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx_r6.text, " ");
  }
}
const _c0 = function (a0) {
  return {
    "move-up": a0
  };
};
class ButtonComponent {
  // @Input() id? : String;
  constructor() {
    this.type = "default";
    this.move = false;
  }
  ngOnInit() {}
}
ButtonComponent.ɵfac = function ButtonComponent_Factory(t) {
  return new (t || ButtonComponent)();
};
ButtonComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
  type: ButtonComponent,
  selectors: [["app-button"]],
  inputs: {
    text: "text",
    type: "type",
    link: "link",
    img: "img",
    color: "color",
    move: "move"
  },
  decls: 8,
  vars: 10,
  consts: [[1, "button", 3, "ngClass"], ["class", "button__basic p-font", 4, "ngIf"], ["class", "button__elevate p-font", 4, "ngIf"], ["class", "button__icon", 3, "style", 4, "ngIf"], ["class", "button__explore p-font", 4, "ngIf"], [1, "button__basic", "p-font"], [1, "button__elevate", "p-font"], ["target", "_blank", "rel", "noopener noreferrer", 2, "text-decoration", "none", 3, "href"], [1, "button__icon"], [1, "button__icon-tooltip"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], [1, "button__icon-span"], [3, "src", "alt"], [1, "button__explore", "p-font"], ["href", "url"]],
  template: function ButtonComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](1, ButtonComponent_div_1_Template, 2, 1, "div", 1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, ButtonComponent_div_2_Template, 2, 1, "div", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](3, ButtonComponent_div_3_Template, 3, 2, "div", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](4, ButtonComponent_div_4_Template, 6, 7, "div", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](5, ButtonComponent_div_5_Template, 4, 1, "div", 4);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](6, ButtonComponent_div_6_Template, 6, 1, "div", 4);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](7, ButtonComponent_div_7_Template, 2, 1, "div", 4);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngClass", _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵpureFunction1"](8, _c0, ctx.move));
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.type == "default");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.type == "elevate");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.type == "elevate_w_url");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.type == "icon");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.type == "explore");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.type == "explore_w_link");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.type == "close");
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf],
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n@keyframes _ngcontent-%COMP%_moveInBottom {\n  0% {\n    opacity: 0;\n    transform: translateY(2.5rem);\n  }\n  100% {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.move-up[_ngcontent-%COMP%] {\n  animation: _ngcontent-%COMP%_moveInBottom 0.5s ease-out 0.2s both;\n}\n\n.button__basic[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 0.35em 1.2em;\n  border: 0.1em solid #fffdf7;\n  border-radius: 0.12em;\n  box-sizing: border-box;\n  text-decoration: none;\n  font-family: \"Roboto\", sans-serif;\n  font-weight: 300;\n  color: #191817;\n  text-align: center;\n  transition: all 0.2s;\n  cursor: pointer;\n}\n.button__basic[_ngcontent-%COMP%]:hover {\n  color: #000000;\n  background-color: #FFFFFF;\n}\n.button__elevate[_ngcontent-%COMP%] {\n  text-align: center;\n  text-decoration: none;\n  padding: 1rem 2rem;\n  border-radius: 10rem;\n  transition: all 0.2s;\n  border: none;\n  cursor: pointer;\n  position: relative;\n  background-color: #fffdf7;\n  color: #191817;\n}\n.button__elevate[_ngcontent-%COMP%]::after {\n  content: \"\"; \n  display: inline-block;\n  height: 100%;\n  width: 100%;\n  border-radius: 10rem;\n  position: absolute;\n  top: 0;\n  left: 0;\n  z-index: -1;\n  background-color: #fffdf7;\n  transition: all 0.4s;\n}\n.button__elevate[_ngcontent-%COMP%]:hover {\n  transform: translateY(-1rem);\n  box-shadow: 0.2rem 1rem 2rem rgba(0, 0, 0, 0.2);\n}\n.button__elevate[_ngcontent-%COMP%]:hover::after {\n  transform: scaleX(1.4) scaleY(1.6);\n  opacity: 0;\n}\n.button__elevate[_ngcontent-%COMP%]:active {\n  transform: translateY(-0.1rem);\n  box-shadow: 0.1rem 0.5rem 1rem rgba(0, 0, 0, 0.4);\n}\n.button__icon[_ngcontent-%COMP%] {\n  position: relative;\n  background-color: #fffdf7;\n  border-radius: 50%;\n  padding: 15px;\n  margin: 10px;\n  width: 50px;\n  height: 50px;\n  font-size: 18px;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  flex-direction: column;\n  box-shadow: 0 10px 10px rgba(0, 0, 0, 0.1);\n  cursor: pointer;\n  transition: all 0.2s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  color: var(--color);\n}\n.button__icon[_ngcontent-%COMP%]:hover {\n  background-color: var(--color);\n}\n.button__icon[_ngcontent-%COMP%]:hover   .button__icon-span[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] {\n  filter: invert(100%);\n}\n.button__icon[_ngcontent-%COMP%]:hover   .button__icon-tooltip[_ngcontent-%COMP%] {\n  top: -45px;\n  opacity: 1;\n  visibility: visible;\n  pointer-events: auto;\n}\n.button__icon[_ngcontent-%COMP%]:hover   .button__icon-tooltip[_ngcontent-%COMP%], .button__icon[_ngcontent-%COMP%]:hover   span[_ngcontent-%COMP%] {\n  text-shadow: 0px -1px 0px rgba(0, 0, 0, 0.1);\n}\n.button__icon-tooltip[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  font-size: 14px;\n  background-color: #fffdf7;\n  padding: 5px 8px;\n  border-radius: 5px;\n  box-shadow: 0 10px 10px rgba(0, 0, 0, 0.1);\n  opacity: 0;\n  pointer-events: none;\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.button__icon-tooltip[_ngcontent-%COMP%]::before {\n  position: absolute;\n  content: \"\";\n  height: 8px;\n  width: 8px;\n  background-color: #fffdf7;\n  bottom: -3px;\n  left: 50%;\n  transform: translate(-50%) rotate(45deg);\n  transition: all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n}\n.button__icon-span[_ngcontent-%COMP%] {\n  display: flex;\n}\n.button__icon-span[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%] {\n  transition: all 0.2s cubic-bezier(0.68, -0.55, 0.265, 1.55);\n  width: 2rem;\n}\n.button__explore[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  padding: 1.5rem;\n  font-size: 2rem;\n  text-align: center;\n  color: black;\n  background-color: #e51f26;\n  color: #fffdf7;\n  border: none;\n  border-radius: 0.4rem;\n  transition: 0.2s;\n  cursor: pointer;\n}\n.button__explore[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  margin-left: 1rem;\n  transition: 0.2s;\n}\n.button__explore[_ngcontent-%COMP%]:hover {\n  background-color: #191817;\n}\n.button__explore[_ngcontent-%COMP%]:hover   span[_ngcontent-%COMP%] {\n  margin-left: 1.5rem;\n}\n\n.linkedin[_ngcontent-%COMP%] {\n  color: rgb(14, 118, 168);\n}\n.linkedin[_ngcontent-%COMP%]:hover {\n  background-color: rgb(14, 118, 168);\n}"]
});

/***/ }),

/***/ 105:
/*!**************************************************************!*\
  !*** ./src/app/contact-section/contact-section.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ContactSectionComponent": () => (/* binding */ ContactSectionComponent)
/* harmony export */ });
/* harmony import */ var _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets/languages/es-ES.json */ 8620);
/* harmony import */ var _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../assets/languages/en-US.json */ 7931);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);



class ContactSectionComponent {
  constructor() {
    this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.contact_section;
  }
  ngOnInit() {
    this.selectLanguage();
  }
  ngOnChanges(changes) {
    this.selectLanguage();
  }
  selectLanguage() {
    if (this.language == "es-ES") {
      this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.contact_section;
    } else if (this.language == "en-US") {
      this.text = _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__.contact_section;
    }
  }
}
ContactSectionComponent.ɵfac = function ContactSectionComponent_Factory(t) {
  return new (t || ContactSectionComponent)();
};
ContactSectionComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
  type: ContactSectionComponent,
  selectors: [["app-contact-section"]],
  inputs: {
    language: "language"
  },
  features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
  decls: 10,
  vars: 5,
  consts: [["id", "contact", 1, "contact-section"], [1, "contact-section__contact-form"], [1, "contact-section__contact-form-title", "h1-font"], [1, "contact-section__contact-form__inputs"], ["type", "text", 1, "contact-section__contact-form__inputs-name", 3, "placeholder"], ["type", "email", 1, "contact-section__contact-form__inputs-email", 3, "placeholder"], ["name", "contacto", "cols", "30", "rows", "10"], ["type", "submit", 1, "contact-section__contact-form__inputs-submit", 3, "value"]],
  template: function ContactSectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "div", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "input", 4)(6, "input", 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "textarea", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](9, "input", 7);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx.text.title, " ");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", ctx.text.name_placeholder);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("placeholder", ctx.text.mail_placeholder);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.text_placeholder);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵpropertyInterpolate"]("value", ctx.text.send_button);
    }
  },
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n.contact-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  background-color: #fffdf7;\n  padding: 10rem 17rem;\n  width: 100%;\n}\n@media only screen and (max-width: 75em) {\n  .contact-section[_ngcontent-%COMP%] {\n    height: 100%;\n    padding: 5rem 5rem;\n  }\n}\n.contact-section__contact-form[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  width: 70%;\n  padding: 3rem;\n}\n@media only screen and (max-width: 75em) {\n  .contact-section__contact-form[_ngcontent-%COMP%] {\n    width: 85%;\n    height: 100%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  .contact-section__contact-form[_ngcontent-%COMP%] {\n    width: 95%;\n  }\n}\n.contact-section__contact-form-title[_ngcontent-%COMP%] {\n  font-weight: bold;\n}\n.contact-section__contact-form__inputs[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  width: 50%;\n}\n@media only screen and (max-width: 56.25em) {\n  .contact-section__contact-form__inputs[_ngcontent-%COMP%] {\n    width: 75%;\n  }\n}\n@media only screen and (max-width: 37.5em) {\n  .contact-section__contact-form__inputs[_ngcontent-%COMP%] {\n    width: 95%;\n  }\n}\n.contact-section__contact-form__inputs[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  margin: 1rem;\n}\n.contact-section__contact-form__inputs[_ngcontent-%COMP%]    > input[_ngcontent-%COMP%] {\n  width: 60%;\n}\n@media only screen and (max-width: 56.25em) {\n  .contact-section__contact-form__inputs[_ngcontent-%COMP%]    > input[_ngcontent-%COMP%] {\n    width: 75%;\n  }\n}\n@media only screen and (max-width: 37.5em) {\n  .contact-section__contact-form__inputs[_ngcontent-%COMP%]    > input[_ngcontent-%COMP%] {\n    width: 95%;\n  }\n}\n.contact-section__contact-form__inputs-submit[_ngcontent-%COMP%] {\n  width: 6rem !important;\n}"]
});

/***/ }),

/***/ 6877:
/*!********************************************************************!*\
  !*** ./src/app/experience-section/experience-section.component.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ExperienceSectionComponent": () => (/* binding */ ExperienceSectionComponent)
/* harmony export */ });
/* harmony import */ var _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets/languages/es-ES.json */ 8620);
/* harmony import */ var _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../assets/languages/en-US.json */ 7931);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _button_button_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../button/button.component */ 355);





function ExperienceSectionComponent_div_14_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "app-button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const experience_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", experience_r2.more_info)("type", "elevate_w_url")("link", experience_r2.more_info_link);
  }
}
function ExperienceSectionComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 10)(1, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "h3", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "p", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](9, ExperienceSectionComponent_div_14_div_9_Template, 2, 3, "div", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const experience_r2 = ctx.$implicit;
    const i_r3 = ctx.index;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("0", i_r3 + 1, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](experience_r2.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", experience_r2.content, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", experience_r2.date, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", experience_r2.more_info_link);
  }
}
function ExperienceSectionComponent_div_21_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "app-button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const study_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", study_r6.more_info)("type", "elevate_w_url")("link", study_r6.more_info_link);
  }
}
function ExperienceSectionComponent_div_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 18)(1, "span", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "h3", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "p", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "p", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](9, ExperienceSectionComponent_div_21_div_9_Template, 2, 3, "div", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const study_r6 = ctx.$implicit;
    const i_r7 = ctx.index;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("0", i_r7 + 1, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](study_r6.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", study_r6.content, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", study_r6.date, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", study_r6.more_info_link);
  }
}
class ExperienceSectionComponent {
  constructor() {
    this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.experience_section;
  }
  ngOnInit() {
    this.selectLanguage();
  }
  ngOnChanges(changes) {
    this.selectLanguage();
  }
  selectLanguage() {
    if (this.language == "es-ES") {
      this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.experience_section;
    } else if (this.language == "en-US") {
      this.text = _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__.experience_section;
    }
  }
}
ExperienceSectionComponent.ɵfac = function ExperienceSectionComponent_Factory(t) {
  return new (t || ExperienceSectionComponent)();
};
ExperienceSectionComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
  type: ExperienceSectionComponent,
  selectors: [["app-experience-section"]],
  inputs: {
    language: "language"
  },
  features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]],
  decls: 22,
  vars: 7,
  consts: [["aria-labelledby", "experience-title", 1, "experience-section"], [1, "experience-section__intro"], ["id", "experience-title", 1, "h1-font"], ["id", "experience", 1, "experience-section__jobs"], [1, "experience-section__subheading"], [1, "experience-section__jobs-content"], ["class", "experience-section__jobs-content__box", 4, "ngFor", "ngForOf"], ["id", "studies", 1, "experience-section__studies"], [1, "experience-section__studies-content"], ["class", "experience-section__studies-content__box", 4, "ngFor", "ngForOf"], [1, "experience-section__jobs-content__box"], ["aria-hidden", "true", 1, "experience-section__jobs-content__box__index"], [1, "u-margin-bottom-small", "h3-font"], [1, "u-margin-bottom-medium", "experience-section__jobs-content__box__text", "p-font"], [1, "experience-section__jobs-content__box__date", "p-font"], ["class", "experience-section__jobs-content__box__button", 4, "ngIf"], [1, "experience-section__jobs-content__box__button"], [3, "text", "type", "link"], [1, "experience-section__studies-content__box"], ["aria-hidden", "true", 1, "experience-section__studies-content__box__index"], [1, "u-margin-bottom-medium", "experience-section__studies-content__box__text", "p-font"], [1, "experience-section__studies-content__box__date", "p-font"], ["class", "experience-section__studies-content__box__button", 4, "ngIf"], [1, "experience-section__studies-content__box__button"]],
  template: function ExperienceSectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "section", 0)(1, "header", 1)(2, "p");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "h2", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "div", 3)(9, "h3", 4);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, "01");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "div", 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](14, ExperienceSectionComponent_div_14_Template, 10, 5, "div", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "div", 7)(16, "h3", 4);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](18, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](19, "02");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](20, "div", 8);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](21, ExperienceSectionComponent_div_21_Template, 10, 5, "div", 9);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "02 / THE PRACTICE" : "02 / LA PR\u00C1CTICA");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "Curiosity, put to work." : "Curiosidad, en acci\u00F3n.");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "A path across data engineering, cloud platforms and applied AI." : "Un recorrido por la ingenier\u00EDa de datos, las plataformas cloud y la inteligencia artificial aplicada.");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", ctx.text.title_experience, " ");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.text.experiences);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", ctx.text.title_studies, " ");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.text.studies);
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_4__.NgIf, _button_button_component__WEBPACK_IMPORTED_MODULE_2__.ButtonComponent],
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n.experience-section[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 7rem;\n  width: 100%;\n  padding: 10rem clamp(2rem, 7vw, 10rem);\n  background: #fffdf7;\n}\n.experience-section__intro[_ngcontent-%COMP%] {\n  width: min(120rem, 100%);\n}\n.experience-section__intro[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n  color: #e51f26;\n  font-size: 1.2rem;\n  font-weight: 900;\n  letter-spacing: 0.16em;\n}\n.experience-section__intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  max-width: 85rem;\n  margin-bottom: 1.6rem;\n  text-transform: uppercase;\n}\n.experience-section__intro[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: block;\n  max-width: 58rem;\n  color: #77716b;\n  font-size: 1.6rem;\n  line-height: 1.7;\n}\n.experience-section__jobs[_ngcontent-%COMP%], .experience-section__studies[_ngcontent-%COMP%] {\n  width: min(120rem, 100%);\n  text-align: left;\n  display: flex;\n  flex-direction: column;\n  gap: 2rem;\n}\n.experience-section__jobs-content[_ngcontent-%COMP%], .experience-section__studies-content[_ngcontent-%COMP%] {\n  display: flex;\n  flex-flow: row wrap;\n  align-items: stretch;\n  gap: 2rem;\n}\n.experience-section__jobs-content__box[_ngcontent-%COMP%], .experience-section__studies-content__box[_ngcontent-%COMP%] {\n  position: relative;\n  flex: 1 1 32rem;\n  min-width: 0;\n  padding: 3rem;\n  border: 0.1rem solid #e8e0d2;\n  border-radius: 0.4rem;\n  background: #f5f1e8;\n  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;\n}\n.experience-section__jobs-content__box[_ngcontent-%COMP%]:hover, .experience-section__studies-content__box[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.5rem);\n  border-color: #e51f26;\n  box-shadow: 0 1.8rem 4rem rgba(25, 24, 23, 0.08);\n}\n.experience-section__jobs-content__box[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%], .experience-section__studies-content__box[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  padding-right: 3.5rem;\n  font-weight: 800;\n}\n.experience-section__jobs-content__box__index[_ngcontent-%COMP%], .experience-section__studies-content__box__index[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 2.5rem;\n  right: 2.5rem;\n  color: #e51f26;\n  font-size: 1.4rem;\n  font-weight: 900;\n}\n.experience-section__jobs-content__box__text[_ngcontent-%COMP%], .experience-section__studies-content__box__text[_ngcontent-%COMP%] {\n  color: #77716b;\n}\n.experience-section__jobs-content__box__date[_ngcontent-%COMP%], .experience-section__studies-content__box__date[_ngcontent-%COMP%] {\n  margin-top: 2rem;\n  color: #e51f26;\n  font-size: 1.3rem;\n  font-weight: 800;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.experience-section__jobs-content__box__button[_ngcontent-%COMP%], .experience-section__studies-content__box__button[_ngcontent-%COMP%] {\n  margin-top: 2rem;\n}\n.experience-section__subheading[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  padding-bottom: 1.4rem;\n  border-bottom: 0.1rem solid #e8e0d2;\n  font-size: clamp(2.4rem, 3vw, 3.2rem);\n  font-weight: 900;\n  letter-spacing: -0.05em;\n  text-transform: uppercase;\n}\n.experience-section__subheading[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #e51f26;\n  font-size: 1.2rem;\n  letter-spacing: 0.1em;\n}\n@media (max-width: 600px) {\n  .experience-section[_ngcontent-%COMP%] {\n    gap: 5rem;\n    padding-top: 7rem;\n    padding-bottom: 7rem;\n  }\n  .experience-section__jobs-content__box[_ngcontent-%COMP%], .experience-section__studies-content__box[_ngcontent-%COMP%] {\n    padding: 2rem;\n  }\n}"]
});

/***/ }),

/***/ 970:
/*!********************************************!*\
  !*** ./src/app/footer/footer.component.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FooterComponent": () => (/* binding */ FooterComponent)
/* harmony export */ });
/* harmony import */ var _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets/languages/es-ES.json */ 8620);
/* harmony import */ var _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../assets/languages/en-US.json */ 7931);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _button_button_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../button/button.component */ 355);




class FooterComponent {
  constructor() {
    this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.footer;
  }
  ngOnInit() {
    this.selectLanguage();
  }
  ngOnChanges(changes) {
    this.selectLanguage();
  }
  selectLanguage() {
    if (this.language == "es-ES") {
      this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.footer;
    } else if (this.language == "en-US") {
      this.text = _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__.footer;
    }
  }
}
FooterComponent.ɵfac = function FooterComponent_Factory(t) {
  return new (t || FooterComponent)();
};
FooterComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
  type: FooterComponent,
  selectors: [["app-footer"]],
  inputs: {
    language: "language"
  },
  features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]],
  decls: 35,
  vars: 29,
  consts: [["id", "contact", 1, "footer"], [1, "footer__cta"], [1, "footer__contact-link", 3, "href"], ["aria-hidden", "true"], ["aria-hidden", "true", 1, "footer__glyph"], [1, "footer__bottom"], ["href", "#frontpage", 1, "footer__monogram"], [1, "footer__rrss"], [3, "text", "type", "color", "img", "link"], [1, "footer__creators"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], ["href", "#frontpage", 1, "footer__back-top"]],
  template: function FooterComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "footer", 0)(1, "div", 1)(2, "p");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "h2")(5, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "a", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "span", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, "\u2197");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "span", 4);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14, "?");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "div", 5)(16, "a", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17, "AP");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](18, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](19, ".");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](20, "div", 7);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](21, "app-button", 8)(22, "app-button", 8)(23, "app-button", 8);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](24, "div", 9)(25, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](26);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](27, "a", 10);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](28);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](29, "a", 10);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](30);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](31, "a", 10);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](32);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](33, "a", 11);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](34);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "05 / YOUR TURN" : "05 / TU TURNO");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "Have a good" : "\u00BFTienes un buen");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "problem to solve?" : "reto entre manos?");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("href", ctx.text.email, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"]);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", ctx.language === "en-US" ? "Let\u2019s talk" : "Hablemos", " ");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-label", ctx.language === "en-US" ? "Back to top" : "Volver arriba");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx.text.linkedin_alt)("type", "icon")("color", ctx.text.linkedin_color)("img", ctx.text.linkedin_img)("link", ctx.text.linkedin);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx.text.github_alt)("type", "icon")("color", ctx.text.github_color)("img", ctx.text.github_img)("link", ctx.text.github);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx.text.email_alt)("type", "icon")("color", ctx.text.email_color)("img", ctx.text.email_img)("link", ctx.text.email);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.text.creator);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpropertyInterpolate"]("href", ctx.text.creator_Alba_Link, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"]);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.text.creator_Alba);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpropertyInterpolate"]("href", ctx.text.creator_Ale_Link, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"]);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.text.creator_Ale);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpropertyInterpolate"]("href", ctx.text.creator_Alex_Link, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"]);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.text.creator_Alex);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "Back to top \u2191" : "Volver arriba \u2191");
    }
  },
  dependencies: [_button_button_component__WEBPACK_IMPORTED_MODULE_2__.ButtonComponent],
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n.footer[_ngcontent-%COMP%] {\n  background: #191817;\n  color: #fffdf7;\n}\n.footer__cta[_ngcontent-%COMP%] {\n  position: relative;\n  min-height: 40rem;\n  padding: clamp(5rem, 9vw, 11rem) clamp(2rem, 12vw, 17rem);\n  overflow: hidden;\n  background: #e51f26;\n  color: #fffdf7;\n}\n.footer__cta[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%] {\n  margin-bottom: 1.8rem;\n  font-size: 1.2rem;\n  font-weight: 900;\n  letter-spacing: 0.16em;\n}\n.footer__cta[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  max-width: 90rem;\n  font-size: clamp(4.4rem, 8vw, 10rem);\n  font-weight: 950;\n  line-height: 0.88;\n  letter-spacing: -0.075em;\n  text-transform: uppercase;\n}\n.footer__cta[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n}\n.footer__contact-link[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 1;\n  display: inline-flex;\n  align-items: center;\n  gap: 2rem;\n  margin-top: 3rem;\n  padding: 1.5rem 2rem;\n  background: #191817;\n  color: #fffdf7;\n  font-size: 1.3rem;\n  font-weight: 900;\n  text-decoration: none;\n  text-transform: uppercase;\n  transition: background 0.2s ease, transform 0.2s ease;\n}\n.footer__contact-link[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n}\n.footer__contact-link[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.3rem);\n  background: #fffdf7;\n  color: #191817;\n}\n.footer__glyph[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 8%;\n  bottom: -24rem;\n  color: rgba(25, 24, 23, 0.12);\n  font-size: clamp(35rem, 58vw, 75rem);\n  font-weight: 950;\n  line-height: 0.8;\n  letter-spacing: -0.12em;\n  pointer-events: none;\n}\n.footer__bottom[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  align-items: center;\n  justify-content: space-between;\n  gap: 2rem;\n  padding: 2.5rem clamp(2rem, 7vw, 10rem);\n}\n.footer__monogram[_ngcontent-%COMP%] {\n  color: #fffdf7;\n  font-size: 2.8rem;\n  font-weight: 950;\n  letter-spacing: -0.1em;\n  text-decoration: none;\n}\n.footer__monogram[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #e51f26;\n}\n.footer__rrss[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 0.5rem;\n}\n.footer__creators[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 0.8rem;\n  color: rgba(255, 253, 247, 0.55);\n  font-size: 1rem;\n  text-transform: uppercase;\n}\n.footer__creators[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #fffdf7;\n  text-decoration: none;\n}\n.footer__creators[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: #e51f26;\n}\n.footer__back-top[_ngcontent-%COMP%] {\n  color: #fffdf7;\n  font-size: 1.1rem;\n  font-weight: 800;\n  text-decoration: none;\n  text-transform: uppercase;\n}\n.footer__back-top[_ngcontent-%COMP%]:hover {\n  color: #e51f26;\n}\n@media (max-width: 600px) {\n  .footer__cta[_ngcontent-%COMP%] {\n    min-height: 34rem;\n    padding: 6rem 2.4rem;\n  }\n  .footer__glyph[_ngcontent-%COMP%] {\n    right: -18%;\n    bottom: -13rem;\n  }\n  .footer__bottom[_ngcontent-%COMP%] {\n    justify-content: center;\n    text-align: center;\n  }\n  .footer__creators[_ngcontent-%COMP%] {\n    justify-content: center;\n  }\n}"]
});

/***/ }),

/***/ 7563:
/*!**************************************************!*\
  !*** ./src/app/frontpage/frontpage.component.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FrontpageComponent": () => (/* binding */ FrontpageComponent)
/* harmony export */ });
/* harmony import */ var _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets/languages/es-ES.json */ 8620);
/* harmony import */ var _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../assets/languages/en-US.json */ 7931);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 6895);




function FrontpageComponent_span_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, ",");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
class FrontpageComponent {
  constructor() {
    this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.frontpage;
  }
  ngOnInit() {
    this.selectLanguage();
  }
  ngOnChanges(changes) {
    this.selectLanguage();
  }
  selectLanguage() {
    if (this.language == "es-ES") {
      this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.frontpage;
    } else if (this.language == "en-US") {
      this.text = _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__.frontpage;
    }
  }
}
FrontpageComponent.ɵfac = function FrontpageComponent_Factory(t) {
  return new (t || FrontpageComponent)();
};
FrontpageComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
  type: FrontpageComponent,
  selectors: [["app-frontpage"]],
  inputs: {
    language: "language"
  },
  features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
  decls: 67,
  vars: 22,
  consts: [["id", "frontpage", "aria-labelledby", "frontpage-title", 1, "frontpage"], [1, "frontpage__masthead"], [1, "frontpage__status"], [1, "frontpage__layout"], [1, "frontpage__copy"], [1, "frontpage__eyebrow"], ["id", "frontpage-title", 1, "frontpage__username"], [4, "ngIf"], [1, "frontpage__role"], [1, "frontpage__aboutme"], [1, "frontpage__actions"], ["href", "#proyects", 1, "frontpage__primary-link"], ["aria-hidden", "true"], ["href", "mailto:prietomaciasalejandro@gmail.com", 1, "frontpage__secondary-link"], [1, "frontpage__socials"], ["target", "_blank", "rel", "noopener noreferrer", 3, "href"], [3, "href"], [1, "frontpage__poster"], [1, "frontpage__poster-head"], [1, "frontpage__poster-word"], [1, "frontpage__poster-caption"], ["src", "assets/images/hero-collage.svg", 1, "frontpage__poster-art", 3, "alt"], [1, "frontpage__poster-foot"], ["aria-hidden", "true", 1, "frontpage__poster-stamp"], ["href", "#experience", 1, "frontpage__scroll"]],
  template: function FrontpageComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "section", 0)(1, "div", 1)(2, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](5, "i");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "div", 3)(8, "div", 4)(9, "p", 5)(10, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11, "01");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "h1", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](15, FrontpageComponent_span_15_Template, 2, 0, "span", 7);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](16, "br");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](18);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "p", 8);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](20);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](21, "p", 9);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](22);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](23, "div", 10)(24, "a", 11);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](25);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](26, "span", 12);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](27, "\u2197");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](28, "a", 13);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](29);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](30, "div", 14)(31, "a", 15);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](32);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "span", 12);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](34, "\u2197");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](35, "a", 15);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](36);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](37, "span", 12);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](38, "\u2197");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](39, "a", 16);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](40);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](41, "span", 12);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](42, "\u2197");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](43, "figure", 17)(44, "div", 18)(45, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](46, "AP\u201401");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](47, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](48);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](49, "p", 19);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](50, "FORM");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](51, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](52, ".");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](53, "p", 20);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](54);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](55, "img", 21);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](56, "figcaption", 22)(57, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](58);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](59, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](60, "40\u00B025\u2032N 03\u00B042\u2032W");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](61, "span", 23);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](62, "AP");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](63, "a", 24);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](64);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](65, "span", 12);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](66, "\u2193");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "Independent portfolio \u00B7 Madrid" : "Portfolio independiente \u00B7 Madrid");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "Building what comes next" : "Construyendo lo que viene");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx.language === "en-US" ? "AI, DATA & ENGINEERING" : "IA, DATOS E INGENIER\u00CDA", "");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx.language === "en-US" ? "Make data" : "Dar forma", "");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.language === "en-US");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "make sense." : "a los datos.");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.role);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.about_me);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx.language === "en-US" ? "Explore selected work" : "Ver proyectos seleccionados", " ");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx.language === "en-US" ? "Get in touch" : "Hablemos", " ");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", ctx.language === "en-US" ? "Social links" : "Redes sociales");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("href", ctx.text.linkedin, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsanitizeUrl"]);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", ctx.text.linkedin_alt, " ");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("href", ctx.text.github, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsanitizeUrl"]);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", ctx.text.github_alt, " ");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("href", ctx.text.email, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsanitizeUrl"]);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"]("", ctx.text.email_alt, " ");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "FIELD NOTES / 2025\u201426" : "CUADERNO DE CAMPO / 2025\u201426");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "CONTEMPORARY DATA PRACTICE" : "PR\u00C1CTICA CONTEMPOR\u00C1NEA DE DATOS");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("alt", ctx.language === "en-US" ? "Original red and black abstract collage inspired by contemporary art posters" : "Collage abstracto original en rojo y negro inspirado en carteles de arte contempor\u00E1neo");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "STRUCTURE / SIGNAL / POSSIBILITY" : "ESTRUCTURA / SE\u00D1AL / POSIBILIDAD");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", ctx.language === "en-US" ? "Scroll to explore" : "Despl\u00E1zate para explorar", " ");
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf],
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n.frontpage[_ngcontent-%COMP%] {\n  position: relative;\n  width: 100%;\n  padding: 2.4rem clamp(2rem, 7vw, 10rem) 3rem;\n  background: radial-gradient(ellipse at 94% 12%, rgba(229, 31, 38, 0.08), transparent 27%), #f5f1e8;\n  color: #191817;\n}\n.frontpage__masthead[_ngcontent-%COMP%], .frontpage__poster-head[_ngcontent-%COMP%], .frontpage__poster-foot[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 1rem;\n  font-size: 1.05rem;\n  font-weight: 800;\n  letter-spacing: 0.11em;\n  text-transform: uppercase;\n}\n.frontpage__masthead[_ngcontent-%COMP%] {\n  min-height: 4rem;\n  border-bottom: 0.1rem solid #e8e0d2;\n  color: #77716b;\n}\n.frontpage__status[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 0.8rem;\n}\n.frontpage__status[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  width: 0.8rem;\n  height: 0.8rem;\n  border-radius: 50%;\n  background: #e51f26;\n  box-shadow: 0 0 0 0.4rem rgba(229, 31, 38, 0.12);\n}\n.frontpage__layout[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 1.05fr) minmax(32rem, 0.95fr);\n  align-items: center;\n  gap: clamp(4rem, 8vw, 12rem);\n  width: min(140rem, 100%);\n  margin: 0 auto;\n  padding: clamp(6rem, 9vw, 12rem) 0 7rem;\n}\n.frontpage__copy[_ngcontent-%COMP%] {\n  max-width: 68rem;\n}\n.frontpage__eyebrow[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  margin-bottom: 2.2rem;\n  font-size: 1.2rem;\n  font-weight: 900;\n  letter-spacing: 0.15em;\n}\n.frontpage__eyebrow[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #e51f26;\n}\n.frontpage__username[_ngcontent-%COMP%] {\n  margin-bottom: 2.5rem;\n  font-size: clamp(6rem, 9vw, 12.8rem);\n  font-weight: 950;\n  line-height: 0.78;\n  letter-spacing: -0.09em;\n  text-transform: uppercase;\n}\n.frontpage__username[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #e51f26;\n}\n.frontpage__role[_ngcontent-%COMP%] {\n  margin-bottom: 1.4rem;\n  font-size: clamp(1.8rem, 2vw, 2.4rem);\n  font-weight: 800;\n  line-height: 1.3;\n}\n.frontpage__aboutme[_ngcontent-%COMP%] {\n  max-width: 58rem;\n  color: #77716b;\n  font-size: 1.6rem;\n  line-height: 1.75;\n}\n.frontpage__actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 1.4rem 2.4rem;\n  margin-top: 3.2rem;\n}\n.frontpage__primary-link[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  gap: 2rem;\n  padding: 1.4rem 1.8rem;\n  background: #e51f26;\n  color: #fffdf7;\n  font-size: 1.3rem;\n  font-weight: 900;\n  text-decoration: none;\n  text-transform: uppercase;\n  transition: background 0.2s ease, transform 0.2s ease;\n}\n.frontpage__primary-link[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n}\n.frontpage__primary-link[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.3rem);\n  background: #191817;\n}\n.frontpage__secondary-link[_ngcontent-%COMP%] {\n  padding: 1rem 0;\n  border-bottom: 0.1rem solid #191817;\n  color: #191817;\n  font-size: 1.3rem;\n  font-weight: 900;\n  text-decoration: none;\n  text-transform: uppercase;\n}\n.frontpage__secondary-link[_ngcontent-%COMP%]:hover {\n  border-color: #e51f26;\n  color: #e51f26;\n}\n.frontpage__socials[_ngcontent-%COMP%] {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 2rem;\n  margin-top: 4rem;\n  padding-top: 1.8rem;\n  border-top: 0.1rem solid #e8e0d2;\n}\n.frontpage__socials[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #77716b;\n  font-size: 1.2rem;\n  font-weight: 800;\n  text-decoration: none;\n  text-transform: uppercase;\n}\n.frontpage__socials[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding-left: 0.3rem;\n  color: #e51f26;\n}\n.frontpage__socials[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  color: #191817;\n}\n.frontpage__poster[_ngcontent-%COMP%] {\n  position: relative;\n  align-self: stretch;\n  min-height: 53rem;\n  padding: 2rem;\n  background: #fffdf7;\n  box-shadow: 1.2rem 1.2rem 0 #191817;\n  transform: rotate(1.2deg);\n  transition: transform 0.35s ease, box-shadow 0.35s ease;\n  animation: _ngcontent-%COMP%_poster-entry 0.9s cubic-bezier(0.2, 0.8, 0.2, 1) 0.15s both;\n}\n.frontpage__poster[_ngcontent-%COMP%]:hover {\n  transform: rotate(0) translateY(-0.5rem);\n  box-shadow: 1.7rem 1.7rem 0 #191817;\n}\n@keyframes _ngcontent-%COMP%_poster-entry {\n  from {\n    opacity: 0;\n    transform: translateY(2rem) rotate(3deg);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) rotate(1.2deg);\n  }\n}\n.frontpage__poster-head[_ngcontent-%COMP%], .frontpage__poster-foot[_ngcontent-%COMP%] {\n  font-size: 0.95rem;\n}\n.frontpage__poster-head[_ngcontent-%COMP%] {\n  padding-bottom: 1rem;\n  border-bottom: 0.1rem solid #191817;\n}\n.frontpage__poster-word[_ngcontent-%COMP%] {\n  margin: 1.4rem 0 0;\n  font-size: clamp(6.5rem, 10vw, 13rem);\n  font-weight: 1000;\n  line-height: 0.76;\n  letter-spacing: -0.1em;\n}\n.frontpage__poster-word[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #e51f26;\n}\n.frontpage__poster-caption[_ngcontent-%COMP%] {\n  margin: 0.8rem 0 1.2rem;\n  font-size: clamp(1.1rem, 1.5vw, 1.6rem);\n  font-weight: 900;\n  letter-spacing: 0.025em;\n}\n.frontpage__poster-art[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: clamp(22rem, 32vw, 42rem);\n  object-fit: cover;\n  background: #e51f26;\n}\n.frontpage__poster-foot[_ngcontent-%COMP%] {\n  padding-top: 1rem;\n}\n.frontpage__poster-stamp[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 3rem;\n  bottom: 5rem;\n  display: grid;\n  width: 5rem;\n  height: 5rem;\n  place-items: center;\n  border: 0.2rem solid #e51f26;\n  border-radius: 50%;\n  color: #e51f26;\n  font-size: 1.5rem;\n  font-weight: 900;\n  transform: rotate(12deg);\n}\n.frontpage__scroll[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  gap: 1.2rem;\n  padding: 1.5rem;\n  border-top: 0.1rem solid #e8e0d2;\n  color: #77716b;\n  font-size: 1.1rem;\n  font-weight: 900;\n  letter-spacing: 0.15em;\n  text-decoration: none;\n  text-transform: uppercase;\n}\n.frontpage__scroll[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #e51f26;\n  font-size: 1.8rem;\n  transition: transform 0.2s ease;\n}\n.frontpage__scroll[_ngcontent-%COMP%]:hover   span[_ngcontent-%COMP%] {\n  transform: translateY(0.3rem);\n}\n@media (max-width: 850px) {\n  .frontpage__layout[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 5rem;\n    padding: 7rem 0 5rem;\n  }\n  .frontpage__copy[_ngcontent-%COMP%] {\n    max-width: 70rem;\n  }\n  .frontpage__poster[_ngcontent-%COMP%] {\n    width: min(58rem, 90%);\n    min-height: auto;\n    justify-self: center;\n  }\n  .frontpage__poster-art[_ngcontent-%COMP%] {\n    height: clamp(24rem, 60vw, 38rem);\n  }\n}\n@media (max-width: 520px) {\n  .frontpage[_ngcontent-%COMP%] {\n    padding: 1.8rem 1.8rem 2rem;\n  }\n  .frontpage__masthead[_ngcontent-%COMP%] {\n    justify-content: center;\n    font-size: 0.8rem;\n  }\n  .frontpage__masthead[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:first-child {\n    display: none;\n  }\n  .frontpage__layout[_ngcontent-%COMP%] {\n    gap: 4rem;\n    padding: 7rem 0 4rem;\n  }\n  .frontpage__username[_ngcontent-%COMP%] {\n    font-size: clamp(5.4rem, 17vw, 8rem);\n  }\n  .frontpage__aboutme[_ngcontent-%COMP%] {\n    font-size: 1.5rem;\n  }\n  .frontpage__poster[_ngcontent-%COMP%] {\n    width: 94%;\n    padding: 1.4rem;\n    box-shadow: 0.8rem 0.8rem 0 #191817;\n  }\n  .frontpage__poster-word[_ngcontent-%COMP%] {\n    font-size: clamp(6.8rem, 22vw, 10rem);\n  }\n  .frontpage__poster-head[_ngcontent-%COMP%], .frontpage__poster-foot[_ngcontent-%COMP%] {\n    font-size: 0.75rem;\n  }\n  .frontpage__poster-stamp[_ngcontent-%COMP%] {\n    width: 4rem;\n    height: 4rem;\n    right: 2rem;\n    bottom: 4.2rem;\n  }\n}"]
});

/***/ }),

/***/ 1127:
/*!********************************************************!*\
  !*** ./src/app/info-section/info-section.component.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InfoSectionComponent": () => (/* binding */ InfoSectionComponent)
/* harmony export */ });
/* harmony import */ var _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets/languages/es-ES.json */ 8620);
/* harmony import */ var _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../assets/languages/en-US.json */ 7931);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 6895);




function InfoSectionComponent_li_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "li", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "span", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const language_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate1"](" ", language_r2.name, ":\u00A0 ");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", language_r2.stars + " / 5");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"]("\u2605".repeat(language_r2.stars));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"]("\u2605".repeat(5 - language_r2.stars));
  }
}
function InfoSectionComponent_li_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "li", 9)(1, "span")(2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const tool_r3 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](tool_r3.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](tool_r3.items);
  }
}
class InfoSectionComponent {
  constructor() {
    this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.info_section;
  }
  ngOnInit() {
    this.selectLanguage();
  }
  ngOnChanges(changes) {
    this.selectLanguage();
  }
  selectLanguage() {
    if (this.language == "es-ES") {
      this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.info_section;
    } else if (this.language == "en-US") {
      this.text = _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__.info_section;
    }
  }
}
InfoSectionComponent.ɵfac = function InfoSectionComponent_Factory(t) {
  return new (t || InfoSectionComponent)();
};
InfoSectionComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
  type: InfoSectionComponent,
  selectors: [["app-info-section"]],
  inputs: {
    language: "language"
  },
  features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
  decls: 18,
  vars: 7,
  consts: [["id", "languages_tools", "aria-labelledby", "info-title", 1, "info-section"], [1, "info-section__intro"], ["id", "info-title", 1, "h1-font"], [1, "info-section__card", "info-section__card-languages"], [1, "info-section__card-text", "h1-font"], [1, "info-section__card-list"], ["class", "info-section__card-list-element p-font", 4, "ngFor", "ngForOf"], [1, "info-section__card", "info-section__card-tools"], [1, "info-section__card-text", "h1-font", "info-section__card-text-tools"], [1, "info-section__card-list-element", "p-font"], ["role", "img", 1, "info-section__stars"], [1, "info-section__stars-muted"]],
  template: function InfoSectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "section", 0)(1, "div", 1)(2, "p");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "h2", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "div", 3)(9, "h3", 4);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "ul", 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](12, InfoSectionComponent_li_12_Template, 6, 4, "li", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "div", 7)(14, "h3", 8);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "ul", 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](17, InfoSectionComponent_li_17_Template, 6, 2, "li", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "03 / THE TOOLKIT" : "03 / LAS HERRAMIENTAS");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "From raw signal to real-world value." : "De la se\u00F1al al impacto real.");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "The right tool is the one that makes a useful idea work." : "La mejor herramienta es la que convierte una buena idea en algo \u00FAtil.");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.title_languages);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx.text.languages);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.title_tools);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx.text.tools);
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgForOf],
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n.info-section[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  align-items: stretch;\n  gap: 2.4rem;\n  padding: 10rem clamp(2rem, 7vw, 10rem);\n  width: 100%;\n  background: radial-gradient(circle at 90% 15%, rgba(229, 31, 38, 0.14), transparent 25%), #191817;\n}\n.info-section__intro[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  max-width: 88rem;\n  margin-bottom: 1rem;\n  color: #fffdf7;\n  text-transform: uppercase;\n}\n.info-section__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-bottom: 1.3rem;\n  color: #e51f26;\n  font-size: 1.2rem;\n  font-weight: 900;\n  letter-spacing: 0.16em;\n}\n.info-section__intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.info-section__intro[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: block;\n  max-width: 60rem;\n  color: rgba(255, 253, 247, 0.65);\n  font-size: 1.6rem;\n  line-height: 1.7;\n  text-transform: none;\n}\n.info-section__card[_ngcontent-%COMP%] {\n  min-width: 0;\n  padding: clamp(2rem, 4vw, 4rem);\n  border: 0.1rem solid rgba(25, 24, 23, 0.12);\n  background: #f5f1e8;\n  box-shadow: 0.8rem 0.8rem 0 rgba(229, 31, 38, 0.9);\n}\n.info-section__card-list[_ngcontent-%COMP%] {\n  list-style: none;\n  padding: 2rem 0 0;\n}\n.info-section__card-list-element[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: baseline;\n  justify-content: space-between;\n  gap: 1rem;\n  margin: 1.2rem 0;\n  color: #191817;\n}\n.info-section__card-list-element[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:first-child {\n  display: grid;\n  gap: 0.35rem;\n  width: 100%;\n}\n.info-section__card-list-element[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #e51f26;\n  font-size: 1.15rem;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n}\n.info-section__card-list-element[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%]    + span[_ngcontent-%COMP%] {\n  color: #77716b;\n  font-size: 1.35rem;\n  line-height: 1.55;\n}\n.info-section__card-text[_ngcontent-%COMP%] {\n  font-size: clamp(2.8rem, 4vw, 4.2rem);\n  text-transform: uppercase;\n}\n.info-section__stars[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  color: #e51f26;\n  font-size: 1.6rem;\n  letter-spacing: 0.12em;\n}\n.info-section__stars-muted[_ngcontent-%COMP%] {\n  color: #e8e0d2;\n}\n@media (max-width: 760px) {\n  .info-section[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n    padding-top: 7rem;\n    padding-bottom: 7rem;\n  }\n}"]
});

/***/ }),

/***/ 3626:
/*!******************************************************************!*\
  !*** ./src/app/language-selector/language-selector.component.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LanguageSelectorComponent": () => (/* binding */ LanguageSelectorComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 6895);



function LanguageSelectorComponent_img_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "img", 4);
  }
}
function LanguageSelectorComponent_img_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "img", 5);
  }
}
class LanguageSelectorComponent {
  constructor() {
    this.change_language = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
  }
  changeLanguage(language) {
    this.change_language.emit(language);
  }
  ngOnInit() {}
}
LanguageSelectorComponent.ɵfac = function LanguageSelectorComponent_Factory(t) {
  return new (t || LanguageSelectorComponent)();
};
LanguageSelectorComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
  type: LanguageSelectorComponent,
  selectors: [["app-language-selector"]],
  inputs: {
    current_language: "current_language"
  },
  outputs: {
    change_language: "change_language"
  },
  decls: 4,
  vars: 3,
  consts: [[1, "language-selector"], ["type", "button", 1, "language-selector__button", 3, "click"], ["src", "../../assets/icons/spain.svg", "alt", "", "class", "language-selector__flag", 4, "ngIf"], ["src", "../../assets/icons/united-states-of-america.svg", "alt", "", "class", "language-selector__flag", 4, "ngIf"], ["src", "../../assets/icons/spain.svg", "alt", "", 1, "language-selector__flag"], ["src", "../../assets/icons/united-states-of-america.svg", "alt", "", 1, "language-selector__flag"]],
  template: function LanguageSelectorComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "button", 1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function LanguageSelectorComponent_Template_button_click_1_listener() {
        return ctx.changeLanguage(ctx.current_language === "en-US" ? "es-ES" : "en-US");
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](2, LanguageSelectorComponent_img_2_Template, 1, 0, "img", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtemplate"](3, LanguageSelectorComponent_img_3_Template, 1, 0, "img", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-label", ctx.current_language === "en-US" ? "Cambiar a espa\u00F1ol" : "Switch to English");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.current_language == "en-US");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("ngIf", ctx.current_language == "es-ES");
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.NgIf],
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n.language-selector[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 2rem;\n  right: 2rem;\n  z-index: 111;\n}\n.language-selector__button[_ngcontent-%COMP%] {\n  display: grid;\n  width: 5.2rem;\n  height: 5.2rem;\n  place-items: center;\n  border: 0.1rem solid #e8e0d2;\n  border-radius: 50%;\n  background: #fffdf7;\n  cursor: pointer;\n  transition: transform 0.2s ease;\n}\n.language-selector__button[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.2rem) rotate(6deg);\n}\n.language-selector__flag[_ngcontent-%COMP%] {\n  width: 2.5rem;\n  height: 2.5rem;\n  object-fit: contain;\n}"]
});

/***/ }),

/***/ 1105:
/*!****************************************!*\
  !*** ./src/app/menu/menu.component.ts ***!
  \****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MenuComponent": () => (/* binding */ MenuComponent)
/* harmony export */ });
/* harmony import */ var _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets/languages/es-ES.json */ 8620);
/* harmony import */ var _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../assets/languages/en-US.json */ 7931);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 6895);




function MenuComponent_button_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "button", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function MenuComponent_button_3_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r2);
      const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r1.closeMenu());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", ctx_r0.closeLabel);
  }
}
class MenuComponent {
  constructor() {
    this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.menu;
    this.isOpen = false;
    this.openLabel = 'Open navigation';
    this.closeLabel = 'Close navigation';
  }
  ngOnInit() {
    this.selectLanguage();
  }
  ngOnChanges(changes) {
    this.selectLanguage();
  }
  selectLanguage() {
    if (this.language == "es-ES") {
      this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.menu;
      this.openLabel = 'Abrir navegación';
      this.closeLabel = 'Cerrar navegación';
    } else if (this.language == "en-US") {
      this.text = _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__.menu;
      this.openLabel = 'Open navigation';
      this.closeLabel = 'Close navigation';
    }
  }
  toggleMenu() {
    this.isOpen = !this.isOpen;
  }
  closeMenu() {
    this.isOpen = false;
  }
  closeOnEscape() {
    this.closeMenu();
  }
}
MenuComponent.ɵfac = function MenuComponent_Factory(t) {
  return new (t || MenuComponent)();
};
MenuComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
  type: MenuComponent,
  selectors: [["app-menu"]],
  hostBindings: function MenuComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("keydown.escape", function MenuComponent_keydown_escape_HostBindingHandler() {
        return ctx.closeOnEscape();
      }, false, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresolveDocument"]);
    }
  },
  inputs: {
    language: "language"
  },
  features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
  decls: 28,
  vars: 14,
  consts: [[1, "menu"], ["type", "button", "aria-controls", "site-navigation", 1, "menu__toggle", 3, "click"], ["aria-hidden", "true", 1, "menu-icon"], ["type", "button", "class", "menu__backdrop", 3, "click", 4, "ngIf"], ["id", "site-navigation", 1, "menu__panel"], ["href", "#frontpage", 1, "menu__brand", 3, "click"], [1, "menu__list"], ["href", "#frontpage", 3, "click"], ["href", "#experience", 3, "click"], ["href", "#studies", 3, "click"], ["href", "#languages_tools", 3, "click"], ["href", "#proyects", 3, "click"], ["href", "#contact", 3, "click"], ["type", "button", 1, "menu__backdrop", 3, "click"]],
  template: function MenuComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 0)(1, "button", 1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function MenuComponent_Template_button_click_1_listener() {
        return ctx.toggleMenu();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](2, "span", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](3, MenuComponent_button_3_Template, 1, 1, "button", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "nav", 4)(5, "a", 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function MenuComponent_Template_a_click_5_listener() {
        return ctx.closeMenu();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, "AP");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, ".");
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "ul", 6)(10, "li")(11, "a", 7);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function MenuComponent_Template_a_click_11_listener() {
        return ctx.closeMenu();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "li")(14, "a", 8);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function MenuComponent_Template_a_click_14_listener() {
        return ctx.closeMenu();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](16, "li")(17, "a", 9);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function MenuComponent_Template_a_click_17_listener() {
        return ctx.closeMenu();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](18);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](19, "li")(20, "a", 10);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function MenuComponent_Template_a_click_20_listener() {
        return ctx.closeMenu();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](21);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](22, "li")(23, "a", 11);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function MenuComponent_Template_a_click_23_listener() {
        return ctx.closeMenu();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](24);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "li")(26, "a", 12);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function MenuComponent_Template_a_click_26_listener() {
        return ctx.closeMenu();
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](27);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()();
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-expanded", ctx.isOpen)("aria-label", ctx.isOpen ? ctx.closeLabel : ctx.openLabel);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("menu-icon--open", ctx.isOpen);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.isOpen);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("menu__panel--open", ctx.isOpen);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-hidden", !ctx.isOpen);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.frontpage);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.experience);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.studies);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.languages_tools);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.proyects);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx.text.contact);
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf],
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n.menu[_ngcontent-%COMP%] {\n  position: fixed;\n  top: 2rem;\n  left: 2rem;\n  z-index: 110;\n}\n.menu__toggle[_ngcontent-%COMP%] {\n  position: relative;\n  z-index: 2;\n  display: grid;\n  width: 5.2rem;\n  height: 5.2rem;\n  place-items: center;\n  border: 0.1rem solid rgba(255, 253, 247, 0.25);\n  border-radius: 50%;\n  background: #191817;\n  color: #fffdf7;\n  cursor: pointer;\n  transition: background 0.2s ease, box-shadow 0.2s ease;\n}\n.menu__toggle[_ngcontent-%COMP%]:active {\n  transform: scale(0.96);\n}\n@media (hover: hover) {\n  .menu__toggle[_ngcontent-%COMP%]:hover {\n    background: #e51f26;\n    box-shadow: 0 0.5rem 1.5rem rgba(25, 24, 23, 0.18);\n  }\n}\n.menu-icon[_ngcontent-%COMP%] {\n  position: relative;\n}\n.menu-icon[_ngcontent-%COMP%], .menu-icon[_ngcontent-%COMP%]::before, .menu-icon[_ngcontent-%COMP%]::after {\n  transition: all 0.25s ease;\n  width: 2rem;\n  height: 0.2rem;\n  background-color: #fffdf7;\n  display: inline-block;\n}\n.menu-icon[_ngcontent-%COMP%]::before, .menu-icon[_ngcontent-%COMP%]::after {\n  content: \"\";\n  position: absolute;\n  left: 0;\n}\n.menu-icon[_ngcontent-%COMP%]::before {\n  top: -0.7rem;\n}\n.menu-icon[_ngcontent-%COMP%]::after {\n  top: 0.7rem;\n}\n.menu-icon--open[_ngcontent-%COMP%] {\n  background: transparent;\n}\n.menu-icon--open[_ngcontent-%COMP%]::before {\n  top: 0;\n  transform: rotate(45deg);\n}\n.menu-icon--open[_ngcontent-%COMP%]::after {\n  top: 0;\n  transform: rotate(-45deg);\n}\n.menu__panel[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0 auto 0 0;\n  z-index: 1;\n  display: flex;\n  width: min(38rem, 100vw);\n  flex-direction: column;\n  padding: 10rem 4rem 4rem;\n  background: #191817;\n  color: #fffdf7;\n  box-shadow: 2rem 0 6rem rgba(0, 0, 0, 0.2);\n  transform: translateX(-105%);\n  visibility: hidden;\n  transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1), visibility 0.35s;\n}\n.menu__panel--open[_ngcontent-%COMP%] {\n  transform: translateX(0);\n  visibility: visible;\n}\n.menu__backdrop[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 0;\n  border: 0;\n  background: rgba(25, 24, 23, 0.38);\n  cursor: pointer;\n  animation: _ngcontent-%COMP%_menu-fade-in 0.25s ease both;\n}\n.menu__brand[_ngcontent-%COMP%] {\n  margin-bottom: 4rem;\n  color: #fffdf7;\n  font-size: 3.2rem;\n  font-weight: 900;\n  text-decoration: none;\n  letter-spacing: -0.08em;\n}\n.menu__brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #e51f26;\n}\n.menu__list[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  list-style: none;\n}\n.menu__list[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  padding: 1.4rem 1.2rem;\n  border-bottom: 0.1rem solid rgba(255, 253, 247, 0.16);\n  color: #fffdf7;\n  font-size: 2rem;\n  font-weight: 700;\n  text-decoration: none;\n  transition: color 0.2s ease, padding 0.2s ease;\n}\n.menu__list[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  padding-left: 2rem;\n  color: #e51f26;\n}\n\n@keyframes _ngcontent-%COMP%_menu-fade-in {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}"]
});

/***/ }),

/***/ 4015:
/*!************************************************************!*\
  !*** ./src/app/proyect-detail/proyect-detail.component.ts ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProyectDetailComponent": () => (/* binding */ ProyectDetailComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets/languages/es-ES.json */ 8620);
/* harmony import */ var _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../assets/languages/en-US.json */ 7931);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 6895);





const _c0 = ["closeButton"];
function ProyectDetailComponent_div_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "div", 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function ProyectDetailComponent_div_0_Template_div_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r3.closePopUp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "section", 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function ProyectDetailComponent_div_0_Template_section_click_1_listener($event) {
      return $event.stopPropagation();
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](2, "button", 3, 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function ProyectDetailComponent_div_0_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r4);
      const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r6.closePopUp());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "span", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "\u00D7");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "p", 6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](8, "img", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](9, "h2", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](11, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const project_r1 = ctx.ngIf;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-labelledby", "project-dialog-title");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵattribute"]("aria-label", ctx_r0.text.button_close);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r0.language === "en-US" ? "Selected project" : "Proyecto seleccionado");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("src", project_r1.img_path, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵsanitizeUrl"])("alt", project_r1.img_alt);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](project_r1.title);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](project_r1.content);
  }
}
class ProyectDetailComponent {
  constructor() {
    this.projectId = null;
    this.close = new _angular_core__WEBPACK_IMPORTED_MODULE_2__.EventEmitter();
    this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.proyect_section;
    this.restoreFocusTo = null;
  }
  set closeButton(element) {
    this.dialogCloseButton = element;
    if (element && this.projectId) {
      element.nativeElement.focus();
    }
  }
  get selectedProject() {
    return this.text.proyects.find(project => project.identifier === this.projectId);
  }
  ngOnChanges(changes) {
    var _a;
    if (changes['language']) {
      this.text = this.language === 'en-US' ? _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__.proyect_section : _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.proyect_section;
    }
    if (changes['projectId']) {
      if (this.projectId && !changes['projectId'].previousValue) {
        this.restoreFocusTo = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      }
      document.body.classList.toggle('avoidScroll', Boolean(this.projectId));
      if (!this.projectId) {
        (_a = this.restoreFocusTo) === null || _a === void 0 ? void 0 : _a.focus();
        this.restoreFocusTo = null;
      }
    }
  }
  ngOnDestroy() {
    document.body.classList.remove('avoidScroll');
  }
  closeOnEscape() {
    if (this.projectId) {
      this.closePopUp();
    }
  }
  keepFocusInDialog(event) {
    var _a;
    if (this.projectId) {
      event.preventDefault();
      (_a = this.dialogCloseButton) === null || _a === void 0 ? void 0 : _a.nativeElement.focus();
    }
  }
  closePopUp() {
    this.close.emit();
  }
}
ProyectDetailComponent.ɵfac = function ProyectDetailComponent_Factory(t) {
  return new (t || ProyectDetailComponent)();
};
ProyectDetailComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
  type: ProyectDetailComponent,
  selectors: [["app-proyect-detail"]],
  viewQuery: function ProyectDetailComponent_Query(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
    }
    if (rf & 2) {
      let _t;
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.closeButton = _t.first);
    }
  },
  hostBindings: function ProyectDetailComponent_HostBindings(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("keydown.escape", function ProyectDetailComponent_keydown_escape_HostBindingHandler() {
        return ctx.closeOnEscape();
      }, false, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresolveDocument"])("keydown.tab", function ProyectDetailComponent_keydown_tab_HostBindingHandler($event) {
        return ctx.keepFocusInDialog($event);
      }, false, _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresolveDocument"]);
    }
  },
  inputs: {
    language: "language",
    projectId: "projectId"
  },
  outputs: {
    close: "close"
  },
  features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵNgOnChangesFeature"]],
  decls: 1,
  vars: 1,
  consts: [["class", "proyect-detail", 3, "click", 4, "ngIf"], [1, "proyect-detail", 3, "click"], ["role", "dialog", "aria-modal", "true", "tabindex", "-1", 1, "proyect-detail-content", 3, "click"], ["type", "button", 1, "proyect-detail-content__close", 3, "click"], ["closeButton", ""], ["aria-hidden", "true"], [1, "proyect-detail-content__eyebrow"], [1, "proyect-detail-content__image", 3, "src", "alt"], ["id", "project-dialog-title", 1, "proyect-detail-content__title", "h1-font"], [1, "proyect-detail-content__text", "p-font"]],
  template: function ProyectDetailComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](0, ProyectDetailComponent_div_0_Template, 13, 7, "div", 0);
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.selectedProject);
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf],
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n.proyect-detail[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  z-index: 120;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  padding: 2.4rem;\n  background: rgba(25, 24, 23, 0.76);\n  -webkit-backdrop-filter: blur(0.8rem);\n          backdrop-filter: blur(0.8rem);\n  animation: _ngcontent-%COMP%_modal-fade-in 0.2s ease both;\n}\n.proyect-detail-content[_ngcontent-%COMP%] {\n  background-color: #fffdf7;\n  position: relative;\n  width: min(80rem, 100%);\n  max-height: min(82rem, 100svh - 4.8rem);\n  padding: clamp(2.4rem, 6vw, 6rem);\n  border-radius: 0.6rem;\n  overflow-y: auto;\n  box-shadow: 0 3rem 8rem rgba(0, 0, 0, 0.3);\n  animation: _ngcontent-%COMP%_modal-rise-in 0.3s cubic-bezier(0.2, 0.8, 0.2, 1) both;\n}\n.proyect-detail-content__close[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 1.6rem;\n  right: 1.6rem;\n  z-index: 1;\n  display: grid;\n  width: 4.4rem;\n  height: 4.4rem;\n  place-items: center;\n  border: 0.1rem solid #e8e0d2;\n  border-radius: 50%;\n  background: #fffdf7;\n  color: #191817;\n  font-size: 3rem;\n  line-height: 1;\n  cursor: pointer;\n  transition: background 0.2s ease, color 0.2s ease;\n}\n.proyect-detail-content__close[_ngcontent-%COMP%]:hover {\n  background: #e51f26;\n  color: #fffdf7;\n}\n.proyect-detail-content__eyebrow[_ngcontent-%COMP%] {\n  margin: 0 5rem 2rem 0;\n  color: #e51f26;\n  font-size: 1.3rem;\n  font-weight: 900;\n  letter-spacing: 0.14em;\n  text-transform: uppercase;\n}\n.proyect-detail-content__image[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  max-height: 38rem;\n  margin-bottom: 3rem;\n  object-fit: cover;\n  background: #f5f1e8;\n}\n.proyect-detail-content__title[_ngcontent-%COMP%] {\n  max-width: 68rem;\n  margin-bottom: 2rem;\n  font-size: clamp(3rem, 5vw, 5rem);\n  text-transform: uppercase;\n}\n.proyect-detail-content__text[_ngcontent-%COMP%] {\n  color: #77716b;\n}\n\n@keyframes _ngcontent-%COMP%_modal-fade-in {\n  from {\n    opacity: 0;\n  }\n  to {\n    opacity: 1;\n  }\n}\n@keyframes _ngcontent-%COMP%_modal-rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(1.5rem) scale(0.98);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0) scale(1);\n  }\n}"]
});

/***/ }),

/***/ 6491:
/*!**************************************************************!*\
  !*** ./src/app/proyect-section/proyect-section.component.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProyectSectionComponent": () => (/* binding */ ProyectSectionComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../assets/languages/es-ES.json */ 8620);
/* harmony import */ var _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../assets/languages/en-US.json */ 7931);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 6895);
/* harmony import */ var _proyect_proyect_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../proyect/proyect.component */ 5441);






function ProyectSectionComponent_app_proyect_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "app-proyect", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("openProject", function ProyectSectionComponent_app_proyect_8_Template_app_proyect_openProject_0_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r3.openProject.emit($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const proyect_r1 = ctx.$implicit;
    const i_r2 = ctx.index;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("title", proyect_r1.title)("content", proyect_r1.content)("img", proyect_r1.img_path)("img_alt", proyect_r1.img_alt)("btn", proyect_r1.btn)("id", proyect_r1.identifier)("index", i_r2 + 1)("language", ctx_r0.language);
  }
}
class ProyectSectionComponent {
  constructor() {
    this.openProject = new _angular_core__WEBPACK_IMPORTED_MODULE_3__.EventEmitter();
    this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.proyect_section;
  }
  ngOnInit() {
    this.selectLanguage();
  }
  ngOnChanges(changes) {
    this.selectLanguage();
  }
  selectLanguage() {
    if (this.language == "es-ES") {
      this.text = _assets_languages_es_ES_json__WEBPACK_IMPORTED_MODULE_0__.proyect_section;
    } else if (this.language == "en-US") {
      this.text = _assets_languages_en_US_json__WEBPACK_IMPORTED_MODULE_1__.proyect_section;
    }
  }
}
ProyectSectionComponent.ɵfac = function ProyectSectionComponent_Factory(t) {
  return new (t || ProyectSectionComponent)();
};
ProyectSectionComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
  type: ProyectSectionComponent,
  selectors: [["app-proyect-section"]],
  inputs: {
    language: "language"
  },
  outputs: {
    openProject: "openProject"
  },
  features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵNgOnChangesFeature"]],
  decls: 9,
  vars: 4,
  consts: [["id", "proyects", "aria-labelledby", "projects-title", 1, "proyect-section"], [1, "proyect-section__intro"], ["id", "projects-title", 1, "h1-font"], [3, "title", "content", "img", "img_alt", "btn", "id", "index", "language", "openProject", 4, "ngFor", "ngForOf"], [3, "title", "content", "img", "img_alt", "btn", "id", "index", "language", "openProject"]],
  template: function ProyectSectionComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "section", 0)(1, "header", 1)(2, "p");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "h2", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "span");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](8, ProyectSectionComponent_app_proyect_8_Template, 1, 8, "app-proyect", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "04 / SELECTED WORK" : "04 / PROYECTOS SELECCIONADOS");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "Ideas made tangible." : "Ideas que toman forma.");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.language === "en-US" ? "A few problems worth solving \u2014 and the systems built to solve them." : "Algunos retos interesantes y los sistemas creados para resolverlos.");
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.text.proyects);
    }
  },
  dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_4__.NgForOf, _proyect_proyect_component__WEBPACK_IMPORTED_MODULE_2__.ProyectComponent],
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n.proyect-section[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 2.4rem;\n  padding: 10rem clamp(2rem, 7vw, 10rem);\n  background: radial-gradient(circle at 5% 92%, rgba(229, 31, 38, 0.11), transparent 24%), #191817;\n  color: #fffdf7;\n}\n.proyect-section__intro[_ngcontent-%COMP%] {\n  grid-column: 1/-1;\n  max-width: 92rem;\n  margin-bottom: 2.5rem;\n  text-transform: uppercase;\n}\n.proyect-section__intro[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin-bottom: 1.3rem;\n  color: #e51f26;\n  font-size: 1.2rem;\n  font-weight: 900;\n  letter-spacing: 0.16em;\n}\n.proyect-section__intro[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.proyect-section__intro[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: block;\n  max-width: 56rem;\n  color: rgba(255, 253, 247, 0.62);\n  font-size: 1.6rem;\n  line-height: 1.7;\n  text-transform: none;\n}\n@media (max-width: 760px) {\n  .proyect-section[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    gap: 2rem;\n    padding-top: 7rem;\n    padding-bottom: 7rem;\n  }\n}"]
});

/***/ }),

/***/ 5441:
/*!**********************************************!*\
  !*** ./src/app/proyect/proyect.component.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProyectComponent": () => (/* binding */ ProyectComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 4650);


class ProyectComponent {
  constructor() {
    this.index = 1;
    this.openProject = new _angular_core__WEBPACK_IMPORTED_MODULE_0__.EventEmitter();
  }
}
ProyectComponent.ɵfac = function ProyectComponent_Factory(t) {
  return new (t || ProyectComponent)();
};
ProyectComponent.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
  type: ProyectComponent,
  selectors: [["app-proyect"]],
  inputs: {
    title: "title",
    content: "content",
    img: "img",
    img_alt: "img_alt",
    btn: "btn",
    id: "id",
    index: "index",
    language: "language"
  },
  outputs: {
    openProject: "openProject"
  },
  decls: 12,
  vars: 8,
  consts: [[1, "section", 3, "id"], [1, "section__image", 3, "src", "alt"], [1, "section__index"], [1, "section__title"], [1, "section__description"], ["type", "button", 1, "section__open", 3, "click"], ["aria-hidden", "true"]],
  template: function ProyectComponent_Template(rf, ctx) {
    if (rf & 1) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "article", 0);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](1, "img", 1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](2, "p", 2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "h3", 3);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](5);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "div", 4);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](7);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](8, "button", 5);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵlistener"]("click", function ProyectComponent_Template_button_click_8_listener() {
        return ctx.openProject.emit(ctx.id || "");
      });
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](9);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "span", 6);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "\u2197");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
    }
    if (rf & 2) {
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("id", ctx.id);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](1);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵproperty"]("src", ctx.img, _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵsanitizeUrl"])("alt", ctx.img_alt);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate2"]("", ctx.language === "en-US" ? "PROJECT" : "PROYECTO", " ", ctx.index < 10 ? "0" + ctx.index : ctx.index, "");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.title);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.content, " ");
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](2);
      _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate1"](" ", ctx.btn, " ");
    }
  },
  styles: ["@charset \"UTF-8\";\n\n\n*[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::after, *[_ngcontent-%COMP%]::before {\n  \n  margin: 0;\n  padding: 0;\n  box-sizing: inherit;\n}\n\nhtml[_ngcontent-%COMP%] {\n  font-size: 62.5%; \n  scroll-behavior: smooth;\n  scroll-padding-top: 9rem;\n}\n@media only screen and (max-width: 75em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 56.25%;\n  }\n}\n@media only screen and (max-width: 56.25em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 50%;\n  }\n}\n@media only screen and (min-width: 112.5em) {\n  html[_ngcontent-%COMP%] {\n    font-size: 75%;\n  }\n}\n\n\nbody[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n  font-weight: 400;\n  line-height: 1.7;\n  font-family: Arial, Helvetica, sans-serif;\n  font-synthesis: none;\n  padding: 0;\n  width: 100%;\n  min-width: 32rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow-x: hidden;\n}\n\n[_ngcontent-%COMP%]::selection {\n  background-color: #e51f26;\n  color: #fffdf7;\n}\n\n.avoidScroll[_ngcontent-%COMP%] {\n  overflow: hidden;\n}\n\n[_ngcontent-%COMP%]:focus-visible {\n  outline: 0.3rem solid #e51f26;\n  outline-offset: 0.4rem;\n}\n\n@keyframes _ngcontent-%COMP%_rise-in {\n  from {\n    opacity: 0;\n    transform: translateY(2rem);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.btn[_ngcontent-%COMP%] {\n  position: relative;\n  cursor: pointer;\n  overflow: hidden;\n  font-size: 1.5rem;\n  font-weight: 300;\n  text-decoration: none;\n  text-transform: uppercase;\n  border: none;\n  padding: 0.5rem;\n  color: #191817;\n  transition: all 0.2s;\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #f5f1e8;\n  color: #191817;\n  border-radius: 10rem;\n}\n.btn[_ngcontent-%COMP%]:hover {\n  top: -0.1rem;\n  box-shadow: 0 1rem 4rem rgba(25, 24, 23, 0.16);\n}\n.btn-svg[_ngcontent-%COMP%]:hover, .btn-svg[_ngcontent-%COMP%]    > img[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.15rem);\n  filter: drop-shadow(0.5rem 0.5rem 1rem rgba(0, 0, 0, 0.5));\n}\n.btn__visible[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2rem 7.5rem;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn__invisible[_ngcontent-%COMP%] {\n  display: inline-block;\n  position: absolute;\n  left: 0;\n  top: -100%;\n  padding: 2rem 0;\n  height: 100%;\n  width: 100%;\n  transition: all 0.2s;\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__visible[_ngcontent-%COMP%] {\n  transform: translateY(100%);\n}\n.btn[_ngcontent-%COMP%]:hover   .btn__invisible[_ngcontent-%COMP%] {\n  top: 0;\n}\n.btn[_ngcontent-%COMP%]:focus {\n  outline: none;\n  animation: pulsate 1s infinite;\n}\n\n.h1-font[_ngcontent-%COMP%] {\n  font-size: clamp(3.8rem, 7vw, 7.2rem);\n  line-height: 0.98;\n  letter-spacing: -0.055em;\n  font-weight: 900;\n  text-wrap: balance;\n}\n\n.h2-font[_ngcontent-%COMP%] {\n  font-size: clamp(2.2rem, 3vw, 3.2rem);\n  line-height: 1.15;\n}\n\n.h3-font[_ngcontent-%COMP%] {\n  font-size: clamp(2rem, 2.5vw, 2.6rem);\n  line-height: 1.2;\n}\n\n.p-font[_ngcontent-%COMP%] {\n  font-size: clamp(1.6rem, 1.7vw, 1.8rem);\n  line-height: 1.65;\n}\n\n.u-margin-bottom-large[_ngcontent-%COMP%] {\n  margin-bottom: 3rem;\n}\n\n.u-margin-bottom-medium[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n}\n\n.u-margin-bottom-small[_ngcontent-%COMP%] {\n  margin-bottom: 0.1rem;\n}\n\n@media (prefers-reduced-motion: reduce) {\n  *[_ngcontent-%COMP%], *[_ngcontent-%COMP%]::before, *[_ngcontent-%COMP%]::after {\n    scroll-behavior: auto !important;\n    animation-duration: 0.01ms !important;\n    animation-iteration-count: 1 !important;\n    transition-duration: 0.01ms !important;\n  }\n}\n.section[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  flex-direction: column;\n  min-height: 52rem;\n  padding: 31rem 3rem 3rem;\n  border: 0.1rem solid rgba(255, 253, 247, 0.2);\n  border-radius: 0.4rem;\n  background: #f5f1e8;\n  color: #191817;\n  overflow: hidden;\n  transition: transform 0.3s ease, box-shadow 0.3s ease;\n}\n.section[_ngcontent-%COMP%]:hover {\n  transform: translateY(-0.6rem);\n  box-shadow: 0.8rem 0.8rem 0 #e51f26;\n}\n.section__index[_ngcontent-%COMP%] {\n  margin: 0 0 1rem;\n  color: #e51f26;\n  font-size: 1.1rem;\n  font-weight: 900;\n  letter-spacing: 0.14em;\n}\n.section__title[_ngcontent-%COMP%] {\n  margin-bottom: 1rem;\n  font-size: clamp(2.2rem, 2.8vw, 3rem);\n  font-weight: 900;\n  line-height: 1.05;\n  letter-spacing: -0.05em;\n}\n.section__description[_ngcontent-%COMP%] {\n  margin-bottom: 2rem;\n  color: #77716b;\n  font-size: 1.5rem;\n  line-height: 1.6;\n  display: -webkit-box;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 4;\n  overflow: hidden;\n}\n.section__image[_ngcontent-%COMP%] {\n  position: absolute;\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 21rem;\n  object-fit: cover;\n  background: #f5f1e8;\n  transition: transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1);\n}\n.section[_ngcontent-%COMP%]:hover   .section__image[_ngcontent-%COMP%] {\n  transform: scale(1.025);\n}\n.section__open[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  align-items: center;\n  justify-content: space-between;\n  margin-top: auto;\n  padding: 1.2rem 1.5rem;\n  border: 0;\n  background: #e51f26;\n  color: #fffdf7;\n  font: inherit;\n  font-size: 1.4rem;\n  font-weight: 800;\n  text-align: left;\n  cursor: pointer;\n  transition: background 0.2s ease;\n}\n.section__open[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 1.8rem;\n  transition: transform 0.2s ease;\n}\n.section__open[_ngcontent-%COMP%]:hover {\n  background: #191817;\n}\n.section__open[_ngcontent-%COMP%]:hover   span[_ngcontent-%COMP%] {\n  transform: translate(0.2rem, -0.2rem);\n}\n@media (max-width: 760px) {\n  .section[_ngcontent-%COMP%] {\n    min-height: 48rem;\n    padding: 27rem 2.4rem 2.4rem;\n  }\n  .section__image[_ngcontent-%COMP%] {\n    height: 24rem;\n  }\n}"]
});

/***/ }),

/***/ 2340:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "environment": () => (/* binding */ environment)
/* harmony export */ });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
  production: false
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/plugins/zone-error';  // Included with Angular CLI.

/***/ }),

/***/ 4431:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser */ 1481);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 4650);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 6747);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ 2340);




if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production) {
  (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.enableProdMode)();
}
_angular_platform_browser__WEBPACK_IMPORTED_MODULE_3__.platformBrowser().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule).catch(err => console.error(err));

/***/ }),

/***/ 7931:
/*!*****************************************!*\
  !*** ./src/assets/languages/en-US.json ***!
  \*****************************************/
/***/ ((module) => {

module.exports = JSON.parse('{"menu":{"frontpage":"Main Page","experience":"Experience","studies":"Education & Certifications","languages_tools":"Languages & Tools","proyects":"Projects","contact":"Contact"},"frontpage":{"profile_alt":"Alejandro Prieto Macías","name":"Alejandro Prieto Macías","role":"AI & Data Engineer · Mática Partners","about_me":"B.S. in Computer Science and Engineering from Universidad Carlos III de Madrid, based in Madrid, Spain. Currently working at Mática Partners as an AI & Data Engineer, leading AI initiatives with LLMs, RAG architectures, and autonomous agents. Previously worked as a Data Engineer building end-to-end data pipelines and cloud migrations across AWS, Google Cloud, and Databricks.","linkedin":"https://www.linkedin.com/in/Alejandro-Prieto-Macias/","linkedin_alt":"LinkedIn","linkedin_img":"assets/icons/linkedin.svg","linkedin_color":"rgb(14, 118, 168)","github":"https://github.com/axpm","github_alt":"GitHub","github_img":"assets/icons/github.svg","github_color":"rgb(23, 21, 21)","email":"mailto:prietomaciasalejandro@gmail.com","email_alt":"Email","email_img":"assets/icons/email.svg","email_color":"rgb(199, 22, 16)"},"experience_section":{"title_experience":"Experience","experiences":[{"title":"Mática Partners SL — AI & Data Engineer","content":"Madrid, Spain (Hybrid). Led an AI initiative in the sports retail industry applying LLMs and autonomous agents to extract real-time actionable insights from commercial data. Architected and implemented a RAG pipeline within a multi-agent framework, developed a specialized agent to autonomously query Databricks for commercial data analysis, and built orchestrated AI agent pipelines (ADK, LangGraph, A2A) with full observability via Arize Phoenix and Langfuse. Tools: ADK, LangGraph, A2A, Arize Phoenix, Langfuse, Databricks Genie, Python, Databricks, and Docker.","more_info":"More info","more_info_link":"https://www.matica.ai","color":"rgb(100, 100, 0)","date":"2025 - Present"},{"title":"Mática Partners SL — Data Engineer","content":"Madrid, Spain (Hybrid). Designed and implemented end-to-end processing flows and ingestion pipelines from multiple sources; built features and KPIs; managed cloud storage. Migration project from a stack based on Redshift, Airflow, and BigQuery to Databricks, PySpark, and Data Lake on S3. Sectors: Communication, Education, and Sports Retail. Tools: AWS, Google Cloud, Python, PySpark, Docker, Databricks, Airflow, Tableau, Superset, and Clickhouse.","more_info":"More info","more_info_link":"https://www.matica.ai","color":"rgb(100, 100, 50)","date":"Sept. 2021 - 2025"},{"title":"Everis SLU (NTT Data) — Intern as Salesforce Developer","content":"Madrid, Spain (Mostly Remote). Training in Salesforce\'s environment, requirements analysis, and development of objects and UI in Salesforce.","more_info":"More info","more_info_link":"","color":"rgb(100, 100, 100)","date":"Mar. 2021 - Jun. 2021"}],"title_studies":"Education & Certifications","studies":[{"title":"University Carlos III Madrid — B.S. in Computer Science and Engineering","content":"Leganés, Madrid. Average Grade: 8.37. Excellence Scholarship (2020-2021) awarded by the Community of Madrid. Degree\'s Thesis: design of a tool for the physical interaction with virtual objects using open-source software, JavaScript, and Arduino.","more_info":"Thesis repository","more_info_link":"https://github.com/axpm/threejs-VR-Tangible","color":"rgb(100, 200, 0)","date":"Sept. 2017 - Jul. 2021"},{"title":"AWS Certified Solutions Architect","content":"AWS Training — Online Training.","more_info":"","more_info_link":"","color":"rgb(0, 120, 200)","date":"Nov. 2025"},{"title":"Google Cloud Associate Cloud Engineer","content":"Google Cloud — Online Training.","more_info":"","more_info_link":"","color":"rgb(66, 133, 244)","date":"Sept. 2023"},{"title":"AWS Certified Developer","content":"AWS Training — Online Training.","more_info":"","more_info_link":"","color":"rgb(255, 153, 0)","date":"Nov. 2022"},{"title":"AWS Certified Cloud Practitioner","content":"AWS Training — Online Training.","more_info":"","more_info_link":"","color":"rgb(255, 153, 0)","date":"Nov. 2021"},{"title":"Additional Courses — Udemy","content":"PySpark Course (8h, Jun. 2021), Advanced CSS and Sass (20h, Jul. 2020), and JavaScript (40h, Jun. 2020).","more_info":"","more_info_link":"","color":"rgb(120, 80, 200)","date":"Jun. 2020 - Jun. 2021"}]},"info_section":{"title_languages":"Languages","languages":[{"name":"Spanish (Native)","stars":5},{"name":"English (C1)","stars":4},{"name":"Italian (B2)","stars":3}],"title_tools":"Skills & Tools","tools":[{"name":"AI","items":"RAG, LLMs, Prompt Engineering, Claude, Gemini, LangChain, Embeddings, Vector Databases"},{"name":"Agents","items":"ADK, A2A, LangGraph, Arize Phoenix, Databricks Genie, Langfuse"},{"name":"AWS","items":"S3, Redshift, Lambda, Glue Jobs, Glue Workflows, Secrets Manager, EC2, SQS, SNS, CloudWatch, IAM, VPC, Step Functions, ECR, CodeArtifact"},{"name":"Google Cloud","items":"BigQuery, Storage, Secrets Manager, Artifact Registry, GKE, Composer"},{"name":"Data Visualization","items":"Superset, Tableau, Splunk"},{"name":"Other tools","items":"Docker, Databricks, Airflow, MongoDB, ElasticSearch, mySQL, API REST"},{"name":"Programming","items":"Python, PySpark, JavaScript, Java, C++, LaTeX"}]},"proyect_section":{"proyects":[{"id":"project-1","identifier":"project-1","title":"Sports Retail — Multi-Agent AI Project","content":"AI initiative at Mática Partners (2025 - Present) in the sports retail sector applying LLMs and autonomous agents to extract real-time actionable insights from commercial data. Features a RAG pipeline within a multi-agent framework, a specialized agent for autonomous Databricks querying, and orchestration via ADK, LangGraph, and A2A with observability through Arize Phoenix and Langfuse.","img_path":"assets/images/project-agents.svg","img_alt":"Original illustration of a network of artificial intelligence agents","btn":"More info"},{"id":"project-2","identifier":"project-2","title":"Cloud Data Platform Migration","content":"Data engineering project at Mática Partners (2021 - 2025) migrating from a stack based on Redshift, Airflow, and BigQuery to Databricks, PySpark, and a Data Lake on S3, along with end-to-end ingestion pipelines, features, and KPIs.","img_path":"assets/images/project-dataplatform.svg","img_alt":"Original illustration of a layered data architecture","btn":"More info"},{"id":"project-3","identifier":"project-3","title":"Degree\'s Thesis: Physical Interaction with Virtual Objects","content":"B.S. thesis at University Carlos III Madrid (2021). Design of a tool for the physical interaction with virtual objects using open-source software, JavaScript, and Arduino. Available at github.com/axpm/threejs-VR-Tangible.","img_path":"assets/images/project-spatial.svg","img_alt":"Original illustration of a three-dimensional object in virtual space","btn":"More info"},{"id":"project-4","identifier":"project-4","title":"COVID-19 Detection using AI (CSIC)","content":"Extracurricular project carried out in collaboration with CSIC in Madrid (March 2020) focused on COVID-19 detection using artificial intelligence.","img_path":"assets/images/project-research.svg","img_alt":"Original illustration of a scientific research signal","btn":"More info"}],"button_close":"Close"},"contact_section":{"title":"Contact","name_placeholder":"Your name","mail_placeholder":"Your email","text_placeholder":"Write your message here","send_button":"Send"},"footer":{"linkedin":"https://www.linkedin.com/in/Alejandro-Prieto-Macias/","linkedin_alt":"LinkedIn","linkedin_img":"assets/icons/linkedin.svg","linkedin_color":"rgb(14, 118, 168)","github":"https://github.com/axpm","github_alt":"GitHub","github_img":"assets/icons/github.svg","github_color":"rgb(23, 21, 21)","email":"mailto:prietomaciasalejandro@gmail.com","email_alt":"Email","email_img":"assets/icons/email.svg","email_color":"rgb(199, 22, 16)","creator":"Created by:","creator_Alba":"akua21","creator_Alba_Link":"https://www.github.com/akua21","creator_Ale":"Pheithar","creator_Ale_Link":"https://www.github.com/Pheithar","creator_Alex":"axpm","creator_Alex_Link":"https://www.github.com/axpm"}}');

/***/ }),

/***/ 8620:
/*!*****************************************!*\
  !*** ./src/assets/languages/es-ES.json ***!
  \*****************************************/
/***/ ((module) => {

module.exports = JSON.parse('{"menu":{"frontpage":"Página Principal","experience":"Experiencia","studies":"Formación y Certificaciones","languages_tools":"Idiomas y Herramientas","proyects":"Proyectos","contact":"Contacto"},"frontpage":{"profile_alt":"Alejandro Prieto Macías","name":"Alejandro Prieto Macías","role":"AI & Data Engineer · Mática Partners","about_me":"Graduado en Ingeniería Informática por la Universidad Carlos III de Madrid, con base en Madrid. Actualmente trabajo en Mática Partners como AI & Data Engineer, liderando iniciativas de IA con LLMs, arquitecturas RAG y agentes autónomos. Anteriormente trabajé como Data Engineer desarrollando pipelines end-to-end y migraciones cloud en AWS, Google Cloud y Databricks.","linkedin":"https://www.linkedin.com/in/Alejandro-Prieto-Macias/","linkedin_alt":"LinkedIn","linkedin_img":"assets/icons/linkedin.svg","linkedin_color":"rgb(14, 118, 168)","github":"https://github.com/axpm","github_alt":"GitHub","github_img":"assets/icons/github.svg","github_color":"rgb(23, 21, 21)","email":"mailto:prietomaciasalejandro@gmail.com","email_alt":"Email","email_img":"assets/icons/email.svg","email_color":"rgb(199, 22, 16)"},"experience_section":{"title_experience":"Experiencia","experiences":[{"title":"Mática Partners SL — AI & Data Engineer","content":"Madrid, España (Híbrido). Liderazgo de una iniciativa de IA en el sector Sports Retail aplicando LLMs y agentes autónomos para extraer insights accionables en tiempo real a partir de datos comerciales. Arquitectura e implementación de un pipeline RAG en un framework multi-agente, desarrollo de un agente especializado para consultar Databricks de forma autónoma y orquestación con ADK, LangGraph y A2A con observabilidad mediante Arize Phoenix y Langfuse. Herramientas: ADK, LangGraph, A2A, Arize Phoenix, Langfuse, Databricks Genie, Python, Databricks y Docker.","more_info":"Más información","more_info_link":"https://www.matica.ai","color":"rgb(100, 100, 0)","date":"2025 - Actualidad"},{"title":"Mática Partners SL — Data Engineer","content":"Madrid, España (Híbrido). Diseño e implementación de flujos de procesamiento y pipelines de ingesta end-to-end desde múltiples fuentes, construcción de features y KPIs y gestión de almacenamiento en la nube. Proyecto de migración de un stack basado en Redshift, Airflow y BigQuery a Databricks, PySpark y Data Lake en S3. Sectores: Comunicación, Educación y Sports Retail. Herramientas: AWS, Google Cloud, Python, PySpark, Docker, Databricks, Airflow, Tableau, Superset y Clickhouse.","more_info":"Más información","more_info_link":"https://www.matica.ai","color":"rgb(100, 100, 50)","date":"Septiembre 2021 - 2025"},{"title":"Everis SLU (NTT Data) — Prácticas como Desarrollador Salesforce","content":"Madrid, España (Mayormente remoto). Formación en el entorno de Salesforce, análisis de requisitos y desarrollo de objetos e interfaz de usuario en Salesforce.","more_info":"Más información","more_info_link":"","color":"rgb(100, 100, 100)","date":"Marzo 2021 - Junio 2021"}],"title_studies":"Formación y Certificaciones","studies":[{"title":"Universidad Carlos III de Madrid — Grado en Ingeniería Informática","content":"Leganés, Madrid. Nota media: 8,37. Beca de Excelencia (2020-2021) de la Comunidad de Madrid. Trabajo de Fin de Grado: diseño de una herramienta para la interacción física con objetos virtuales utilizando software Open Source, JavaScript y Arduino.","more_info":"Repositorio del TFG","more_info_link":"https://github.com/axpm/threejs-VR-Tangible","color":"rgb(100, 200, 0)","date":"Septiembre 2017 - Julio 2021"},{"title":"AWS Certified Solutions Architect","content":"AWS Training — Formación online.","more_info":"","more_info_link":"","color":"rgb(0, 120, 200)","date":"Noviembre 2025"},{"title":"Google Cloud Associate Cloud Engineer","content":"Google Cloud — Formación online.","more_info":"","more_info_link":"","color":"rgb(66, 133, 244)","date":"Septiembre 2023"},{"title":"AWS Certified Developer","content":"AWS Training — Formación online.","more_info":"","more_info_link":"","color":"rgb(255, 153, 0)","date":"Noviembre 2022"},{"title":"AWS Certified Cloud Practitioner","content":"AWS Training — Formación online.","more_info":"","more_info_link":"","color":"rgb(255, 153, 0)","date":"Noviembre 2021"},{"title":"Formación complementaria — Udemy","content":"PySpark Course (8h, junio 2021), Advanced CSS and Sass (20h, julio 2020) y JavaScript (40h, junio 2020).","more_info":"","more_info_link":"","color":"rgb(120, 80, 200)","date":"Junio 2020 - Junio 2021"}]},"info_section":{"title_languages":"Idiomas","languages":[{"name":"Español (Nativo)","stars":5},{"name":"Inglés (C1)","stars":4},{"name":"Italiano (B2)","stars":3}],"title_tools":"Herramientas y Tecnologías","tools":[{"name":"IA","items":"RAG, LLMs, Prompt Engineering, Claude, Gemini, LangChain, Embeddings, Vector Databases"},{"name":"Agentes","items":"ADK, A2A, LangGraph, Arize Phoenix, Databricks Genie, Langfuse"},{"name":"AWS","items":"S3, Redshift, Lambda, Glue Jobs, Glue Workflows, Secrets Manager, EC2, SQS, SNS, CloudWatch, IAM, VPC, Step Functions, ECR, CodeArtifact"},{"name":"Google Cloud","items":"BigQuery, Storage, Secrets Manager, Artifact Registry, GKE, Composer"},{"name":"Visualización de Datos","items":"Superset, Tableau, Splunk"},{"name":"Otras herramientas","items":"Docker, Databricks, Airflow, MongoDB, ElasticSearch, mySQL, API REST"},{"name":"Programación","items":"Python, PySpark, JavaScript, Java, C++, LaTeX"}]},"proyect_section":{"proyects":[{"id":"project-1","identifier":"project-1","title":"Sports Retail — Proyecto de IA Multi-Agente","content":"Iniciativa de IA en Mática Partners (2025 - Actualidad) para el sector sports retail aplicando LLMs y agentes autónomos con el objetivo de extraer insights accionables en tiempo real desde datos comerciales. Incluye un pipeline RAG dentro de un framework multi-agente, un agente especializado para consultar Databricks de forma autónoma y orquestación con ADK, LangGraph y A2A con observabilidad en Arize Phoenix y Langfuse.","img_path":"assets/images/project-agents.svg","img_alt":"Ilustración original de una red de agentes de inteligencia artificial","btn":"Más información"},{"id":"project-2","identifier":"project-2","title":"Migración de Plataforma Cloud de Datos","content":"Proyecto de ingeniería de datos en Mática Partners (2021 - 2025) centrado en la migración desde una arquitectura basada en Redshift, Airflow y BigQuery hacia Databricks, PySpark y un Data Lake sobre S3, junto con el diseño de pipelines de ingesta end-to-end, features y KPIs.","img_path":"assets/images/project-dataplatform.svg","img_alt":"Ilustración original de una arquitectura de datos por capas","btn":"Más información"},{"id":"project-3","identifier":"project-3","title":"TFG: Interacción física con objetos virtuales","content":"Trabajo de Fin de Grado en la Universidad Carlos III de Madrid (2021). Diseño de una herramienta para la interacción física con objetos virtuales empleando software Open Source, JavaScript y Arduino. Código disponible en github.com/axpm/threejs-VR-Tangible.","img_path":"assets/images/project-spatial.svg","img_alt":"Ilustración original de un objeto tridimensional en un espacio virtual","btn":"Más información"},{"id":"project-4","identifier":"project-4","title":"Detección de COVID-19 mediante IA (CSIC)","content":"Proyecto extracurricular realizado en colaboración con el CSIC en Madrid (marzo de 2020) enfocado en la detección de COVID-19 mediante técnicas de inteligencia artificial.","img_path":"assets/images/project-research.svg","img_alt":"Ilustración original de una señal de investigación científica","btn":"Más información"}],"button_close":"Cerrar"},"contact_section":{"title":"Contacto","name_placeholder":"Tu nombre","mail_placeholder":"Tu correo","text_placeholder":"Escribe aquí tu texto","send_button":"Enviar"},"footer":{"linkedin":"https://www.linkedin.com/in/Alejandro-Prieto-Macias/","linkedin_alt":"LinkedIn","linkedin_img":"assets/icons/linkedin.svg","linkedin_color":"rgb(14, 118, 168)","github":"https://github.com/axpm","github_alt":"GitHub","github_img":"assets/icons/github.svg","github_color":"rgb(23, 21, 21)","email":"mailto:prietomaciasalejandro@gmail.com","email_alt":"Email","email_img":"assets/icons/email.svg","email_color":"rgb(199, 22, 16)","creator":"Creado por:","creator_Alba":"akua21","creator_Alba_Link":"https://www.github.com/akua21","creator_Ale":"Pheithar","creator_Ale_Link":"https://www.github.com/Pheithar","creator_Alex":"axpm","creator_Alex_Link":"https://www.github.com/axpm"}}');

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(4431)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);