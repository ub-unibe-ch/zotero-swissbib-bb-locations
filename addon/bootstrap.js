var SUL;

function log(msg) {
	Zotero.debug("[ Swisscovery UB Bern Locations ] : " + msg);
}

async function install() {
	log("Installed version 0.2.12 of" + `'${id}'`);
}

async function startup({ id, version, rootURI }) {
	try {

		log("Starting plugin");
		log("id: " + `'${id}'`);
		log("version: " + `'${version}'`);
		log("rootURI: " + `'${rootURI}'`);
		//log("Saving to: " + Zotero.Prefs.get('extensions.SUL.targetField', true))

		// register preference pane
		Zotero.PreferencePanes.register({
			pluginID: 'zoteroswisscoveryubbernlocations@ubbe.org',
			src: rootURI + 'content/prefs.xhtml',
			//scripts: [rootURI + 'preferences.js'],
		});

		// Zotero 11 (Fx153) refuses file:/jar: subscripts via plain loadSubScript
		// without allowUnsafeURL (security.allow_unsafe_subscript_loads is slated
		// for removal). target must be the same bootstrap-sandbox global the plain
		// call would have used — that's where `var SUL` lives.
		Services.scriptloader.loadSubScriptWithOptions(rootURI + 'swisscoveryubbernlocations.js', {
			target: globalThis,
			allowUnsafeURL: true,
		});

		SUL.init({ id, version, rootURI });
		SUL.registerMenu();
		for (const win of Zotero.getMainWindows()) {
			if (win.ZoteroPane) {
				SUL.ensureFTL(win);
				SUL.registerShortcuts(win);
			}
		}
	} catch (error) {
		log("Error during startup");
		log(error);
	}
}

function onMainWindowLoad({ window }) {
	try {
		SUL.ensureFTL(window);
		SUL.registerShortcuts(window);
	} catch (error) {
		log("Error while loading main window");
		log(error);
	}
}

function shutdown() {
	try {
		log("Shutting down");
		for (const win of Zotero.getMainWindows()) {
			if (win.ZoteroPane) SUL.unregisterShortcuts(win);
		}
		SUL.unregisterMenu();
		SUL = undefined;
	} catch (error) {
		log("Error while shutting down");
		log(error);
	}
}

function uninstall() {
	try {
		log("Uninstalled");
	} catch (error) {
		log("Error while uninstalling");
		log(error);
	}
}