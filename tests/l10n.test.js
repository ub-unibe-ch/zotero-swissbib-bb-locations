describe("SUL Plugin - l10n cache/template + Zotero-11 multi-window helpers", () => {
  let SUL;

  beforeEach(() => {
    jest.resetModules();
    const mainWin = {};
    global.Zotero = {
      debug: () => {},
      getMainWindow: () => mainWin,
      getActiveZoteroPane: () => undefined,
    };
    SUL = require("../src/swisscoveryubbernlocations");
  });

  test("formatL10nTemplate interpolates FTL placeholders", () => {
    SUL._l10nCache.set("picker-title-count", "({ $count } ausgewählt)");
    SUL._l10nCache.set("picker-add-freetext", '+ "{ $query }" hinzufügen');
    expect(SUL.formatL10nTemplate("picker-title-count", { count: 3 })).toBe("(3 ausgewählt)");
    expect(SUL.formatL10nTemplate("picker-add-freetext", { query: "12.4" })).toBe('+ "12.4" hinzufügen');
  });

  test("formatL10nTemplate leaves unknown placeholders intact and falls back on cache miss", () => {
    SUL._l10nCache.set("picker-title-items", "({ $count } Titel)");
    expect(SUL.formatL10nTemplate("picker-title-items", {})).toBe("({ $count } Titel)");
    expect(SUL.formatL10n("picker-nonexistent")).toBe("picker-nonexistent");
  });

  test("ensureL10n fetches only missing keys via formatValue and caches them", async () => {
    const fetched = [];
    global.Zotero.getMainWindow = () => ({
      Localization: class {
        formatValue(id) {
          fetched.push(id);
          return Promise.resolve(`resolved:${id}`);
        }
      },
    });
    SUL.L10N_KEYS = ["picker-empty", "picker-hint-legend"]; // narrow the set for this test
    await SUL.ensureL10n();
    await SUL.ensureL10n(); // second call is a no-op
    expect(fetched).toHaveLength(2);
    expect(fetched[0]).toBe("zoteroswisscoveryubbernlocations-picker-empty");
    expect(SUL.formatL10n("picker-empty")).toBe("resolved:zoteroswisscoveryubbernlocations-picker-empty");
  });

  test("resolveZoteroPane prefers the window the action came from", () => {
    const winPane = { getSelectedItems: () => ["win-items"] };
    const win = { ZoteroPane: winPane };
    global.Zotero.platformMajorVersion = 10;
    expect(SUL.resolveZoteroPane(win)).toBe(winPane);
  });

  test("resolveZoteroPane falls back to the active pane on z11 windows without a library view", () => {
    const activePane = { getSelectedItems: () => ["active"] };
    global.Zotero.getActiveZoteroPane = () => activePane;
    global.Zotero.platformMajorVersion = 11;
    // reader-only window: ZoteroPane without libraryView
    expect(SUL.resolveZoteroPane({ ZoteroPane: {} })).toBe(activePane);
    // a window WITH a library view is used directly
    const goodWin = { ZoteroPane: { libraryView: {}, getSelectedItems: () => ["ok"] } };
    expect(SUL.resolveZoteroPane(goodWin)).toBe(goodWin.ZoteroPane);
  });

  test("winFromEvent resolves the event's window and falls back safely", () => {
    const win = { name: "second" };
    const event = { target: { ownerDocument: { defaultView: win } } };
    expect(SUL.winFromEvent(event)).toBe(win);
    const mainWin = global.Zotero.getMainWindow();
    expect(SUL.winFromEvent(undefined)).toBe(mainWin);
  });
});
