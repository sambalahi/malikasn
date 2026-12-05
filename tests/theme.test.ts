import { test } from "node:test";
import assert from "node:assert/strict";

import {
  attributsRacine,
  choixValide,
  themeSombre,
  themeSuivant,
} from "../src/lib/theme";

test("thème : le choix « system » suit le réglage du système", () => {
  assert.equal(themeSombre("system", true), true);
  assert.equal(themeSombre("system", false), false);
});

test("thème : un choix manuel prime sur le système", () => {
  assert.equal(themeSombre("dark", false), true);
  assert.equal(themeSombre("light", true), false);
});

test("thème : le bouton bascule entre clair et sombre", () => {
  assert.equal(themeSuivant("dark"), "light");
  assert.equal(themeSuivant("light"), "dark");
  assert.equal(themeSuivant("system"), "dark");
});

test("thème : validation du choix mémorisé", () => {
  assert.equal(choixValide("system"), true);
  assert.equal(choixValide("light"), true);
  assert.equal(choixValide("dark"), true);
  assert.equal(choixValide("clair"), false);
  assert.equal(choixValide(null), false);
  assert.equal(choixValide(undefined), false);
});

test("thème : attributs appliqués à la racine du document", () => {
  assert.deepEqual(attributsRacine("dark", false), { className: "dark", dataTheme: "dark" });
  assert.deepEqual(attributsRacine("light", true), { className: "", dataTheme: "light" });
  assert.deepEqual(attributsRacine("system", true), { className: "dark", dataTheme: "dark" });
  assert.deepEqual(attributsRacine("system", false), { className: "", dataTheme: "light" });
});
