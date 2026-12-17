import { NextRequest } from "next/server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { proxy } from "@/proxy";
import { signSessionToken } from "@/server/jwt";

const SECRET = "un-secret-de-test-assez-long-0123456789abcdef";

const req = (path: string, cookie?: string) =>
  new NextRequest(`https://pole.exemple.org${path}`, { headers: cookie ? { cookie } : {} });

beforeAll(() => {
  process.env.SESSION_SECRET = SECRET;
  process.env.ESPACE_EQUIPE = "1";
});
afterAll(() => {
  delete process.env.ESPACE_EQUIPE;
});

describe("accès aux pages et aux données : cookie signé obligatoire", () => {
  const PRIVATE = [
    "/accueil",
    "/calendrier",
    "/equipe",
    "/mon-espace",
    "/taches",
    "/reglages",
    "/calendrier/export",
    "/calendrier/modele",
    "/qui-es-tu",
  ];

  it.each(PRIVATE)("sans cookie : %s renvoie vers l'écran du code", async (path) => {
    const res = await proxy(req(path));
    expect(res.status).toBe(307);
    expect(new URL(res.headers.get("location")!).pathname).toBe("/acces");
  });

  it("le site vitrine est public, sans cookie, et reste indexable", async () => {
    for (const path of [
      "/",
      "/qui-sommes-nous",
      "/programme",
      "/partenaires",
      "/contact",
      "/sitemap.xml",
      "/contact/",
    ]) {
      const res = await proxy(req(path));
      expect(res.headers.get("location"), path).toBeNull();
      expect(res.headers.get("x-middleware-rewrite"), path).toBeNull();
      expect(res.headers.get("x-robots-tag"), path).toBeNull();
    }
  });

  it("l'espace équipe est marqué « noindex »", async () => {
    expect((await proxy(req("/accueil"))).headers.get("x-robots-tag")).toContain("noindex");
    expect((await proxy(req("/acces"))).headers.get("x-robots-tag")).toContain("noindex");
  });

  it("l'ancienne adresse /bienvenue n'existe plus", async () => {
    expect((await proxy(req("/bienvenue"))).headers.get("location")).not.toBeNull();
  });

  it("« / » reste le site vitrine même pour une personne connectée ; l'intérieur est à /accueil", async () => {
    const token = await signSessionToken({ v: 1 }, SECRET);
    const root = await proxy(req("/", `pc_session=${token}`));
    expect(root.headers.get("x-middleware-rewrite")).toBeNull();
    const home = await proxy(req("/accueil", `pc_session=${token}`));
    expect(home.headers.get("x-middleware-rewrite")).toBeNull();
    expect(home.headers.get("location")).toBeNull();
    const anon = await proxy(req("/accueil"));
    expect(new URL(anon.headers.get("location")!).pathname).toBe("/acces");
  });

  it("garde la page demandée pour y revenir après la saisie du code", async () => {
    const res = await proxy(req("/calendrier?vue=mois"));
    expect(
      decodeURIComponent(new URL(res.headers.get("location")!).searchParams.get("suite")!),
    ).toBe("/calendrier?vue=mois");
  });

  it("l'écran du code reste accessible sans cookie", async () => {
    const res = await proxy(req("/acces"));
    expect(res.headers.get("location")).toBeNull();
  });

  it("avec un cookie valide, la page passe", async () => {
    const token = await signSessionToken({ v: 1 }, SECRET);
    for (const path of PRIVATE) {
      const res = await proxy(req(path, `pc_session=${token}`));
      expect(res.headers.get("location"), path).toBeNull();
    }
  });

  it("un cookie falsifié, signé avec un autre secret ou expiré est refusé", async () => {
    const wrong = await signSessionToken(
      { v: 1 },
      "autre-secret-de-test-assez-long-0123456789abcdef",
    );
    for (const cookie of [
      `pc_session=${wrong}`,
      "pc_session=n-importe-quoi",
      "pc_session=",
      "pc_admin=abc",
    ]) {
      const res = await proxy(req("/equipe", cookie));
      expect(res.status, cookie).toBe(307);
    }
  });

  it("le cookie administrateur seul ne donne aucun accès", async () => {
    const { signAdminToken } = await import("@/server/jwt");
    const admin = await signAdminToken({ v: 1 }, SECRET);
    const res = await proxy(req("/reglages", `pc_admin=${admin}`));
    expect(res.status).toBe(307);
  });

  it("sans SESSION_SECRET configuré, personne n'entre", async () => {
    const token = await signSessionToken({ v: 1 }, SECRET);
    delete process.env.SESSION_SECRET;
    const res = await proxy(req("/equipe", `pc_session=${token}`));
    process.env.SESSION_SECRET = SECRET;
    expect(res.status).toBe(307);
  });
});

describe("espace équipe en pause (ESPACE_EQUIPE absent)", () => {
  const paused = async (path: string, cookie?: string) => {
    const saved = process.env.ESPACE_EQUIPE;
    delete process.env.ESPACE_EQUIPE;
    try {
      return await proxy(req(path, cookie));
    } finally {
      process.env.ESPACE_EQUIPE = saved;
    }
  };

  it("les adresses de l'espace équipe répondent « introuvable », même avec un cookie valide", async () => {
    const token = await signSessionToken({ v: 1 }, SECRET);
    for (const path of ["/accueil", "/acces", "/calendrier", "/qui-es-tu", "/calendrier/export"]) {
      for (const cookie of [undefined, `pc_session=${token}`]) {
        const res = await paused(path, cookie);
        expect(res.headers.get("location"), path).toBeNull();
        expect(new URL(res.headers.get("x-middleware-rewrite")!).pathname, path).toBe(
          "/espace-equipe-en-pause",
        );
      }
    }
  });

  it("le site vitrine, lui, reste ouvert", async () => {
    for (const path of ["/", "/programme", "/partenaires", "/contact", "/qui-sommes-nous"]) {
      const res = await paused(path);
      expect(res.headers.get("x-middleware-rewrite"), path).toBeNull();
    }
  });
});
