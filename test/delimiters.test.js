"use strict"

const assert = require("assert")
const doT = require("..")

describe("custom delimiters", () => {
  describe("via config argument", () => {
    it("should replace delimiters for the current template only", () => {
      const tmplCustom = doT.template("<%= it.foo %>", {delimiters: {start: "<%", end: "%>"}})
      assert.equal(tmplCustom({foo: "bar"}), "bar")
      const tmpl = doT.template("{{= it.foo }}")
      assert.equal(tmpl({foo: "bar"}), "bar")
    })

    it("should support single curly brace delimiters with conditionals and iteration", () => {
      const tmpl = doT.template("{?merchant}/{=merchant}{?}/{=version}/{=product}", {
        argName: ["merchant", "version", "product"],
        delimiters: {start: "{", end: "}"},
      })
      assert.equal(
        tmpl({product: "cookie", version: "1.0.0", merchant: "243"}),
        "/243/1.0.0/cookie"
      )
      assert.equal(tmpl({product: "cookie", version: "1.0.0", merchant: ""}), "/1.0.0/cookie")

      const iterTmpl = doT.template("{~it:x}{?x}{=x}{?}{~}", {
        delimiters: {start: "{", end: "}"},
      })
      assert.equal(iterTmpl(["a", "", "b"]), "ab")
    })
  })

  describe("via global settings", () => {
    afterEach(() => {
      doT.setDelimiters({start: "{{", end: "}}"})
    })

    it("should replace delimiters for all templates", () => {
      doT.setDelimiters({start: "<%", end: "%>"})
      const tmpl = doT.template("<%= it.foo %>")
      assert.equal(tmpl({foo: "bar"}), "bar")
    })

    it("should be ok to pass the same delimiters", () => {
      doT.setDelimiters({start: "{{", end: "}}"})
      const tmpl = doT.template("{{= it.foo }}")
      assert.equal(tmpl({foo: "bar"}), "bar")
    })
  })
})
