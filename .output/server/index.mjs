globalThis.__nitro_main__ = import.meta.url;
import { i as HTTPError, n as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
import { r as FastResponse } from "./_libs/h3-v2+rou3+srvx.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/assets/Footer-Cf44Msz4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f3e1-PT2uDST6NDh24mwrMZSqKxqH6f0\"",
		"mtime": "2026-09-25T15:39:15.479Z",
		"size": 62433,
		"path": "../public/assets/Footer-Cf44Msz4.js"
	},
	"/assets/ProductCard-oQGRfNXM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"17cc-nLCFPjQ0M5o/SUzXUvJJ+eIdvH8\"",
		"mtime": "2026-09-25T15:39:15.479Z",
		"size": 6092,
		"path": "../public/assets/ProductCard-oQGRfNXM.js"
	},
	"/assets/admin-BISYXw74.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3935-/uZNmjekX/JTp5Tn1MgVMI1EFHc\"",
		"mtime": "2026-09-25T15:39:15.480Z",
		"size": 14645,
		"path": "../public/assets/admin-BISYXw74.js"
	},
	"/assets/admin.coupons-ARPytXVC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2090-U1JaSOAcGR8y7iziqgJWMU/ApIo\"",
		"mtime": "2026-09-25T15:39:15.481Z",
		"size": 8336,
		"path": "../public/assets/admin.coupons-ARPytXVC.js"
	},
	"/assets/admin.categories-B3yTZY3t.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2118-0EgS70EsZFNKcGUNOVLlk9m2V0E\"",
		"mtime": "2026-09-25T15:39:15.480Z",
		"size": 8472,
		"path": "../public/assets/admin.categories-B3yTZY3t.js"
	},
	"/assets/admin.customers-DSLmE17Q.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fca-WYbFlXvoXZ17gJvqhta073V4KWA\"",
		"mtime": "2026-09-25T15:39:15.481Z",
		"size": 4042,
		"path": "../public/assets/admin.customers-DSLmE17Q.js"
	},
	"/assets/admin.combos-DqKwG54u.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"47f7-c/Ll/zYKzJmee/iV5AIKphJ1AAA\"",
		"mtime": "2026-09-25T15:39:15.480Z",
		"size": 18423,
		"path": "../public/assets/admin.combos-DqKwG54u.js"
	},
	"/assets/admin.index-Dw4vHHZx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"97c-Zjck7ln0oeePI9tfL7cOXJon2/o\"",
		"mtime": "2026-09-25T15:39:15.481Z",
		"size": 2428,
		"path": "../public/assets/admin.index-Dw4vHHZx.js"
	},
	"/assets/admin.delivery-D8JoL7h7.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d53-Tl1nojWOyQvXRWLBdydsh7zUvoc\"",
		"mtime": "2026-09-25T15:39:15.481Z",
		"size": 7507,
		"path": "../public/assets/admin.delivery-D8JoL7h7.js"
	},
	"/assets/admin.inventory-9hRRdqnC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1b5c-6/D4F/DMCJ1DZbh16TBCljLVXVs\"",
		"mtime": "2026-09-25T15:39:15.481Z",
		"size": 7004,
		"path": "../public/assets/admin.inventory-9hRRdqnC.js"
	},
	"/assets/admin.orders-peIYqC7M.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3dec-F/DIUsEY1T2eiG+EpcOSJ+ILM90\"",
		"mtime": "2026-09-25T15:39:15.481Z",
		"size": 15852,
		"path": "../public/assets/admin.orders-peIYqC7M.js"
	},
	"/assets/admin.settings-hHg3H09G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d67-BBYjI6grGTWXEFPjmFOHxp/B6AU\"",
		"mtime": "2026-09-25T15:39:15.482Z",
		"size": 7527,
		"path": "../public/assets/admin.settings-hHg3H09G.js"
	},
	"/assets/admin.products-250yDQI9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7015-6D5ZEhlR/c9i2YyYVe4ijQwIn9Q\"",
		"mtime": "2026-09-25T15:39:15.481Z",
		"size": 28693,
		"path": "../public/assets/admin.products-250yDQI9.js"
	},
	"/assets/auth-C0jkankL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2e92-0cWqKmOrMIkKit8pB1/fThdJd/M\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 11922,
		"path": "../public/assets/auth-C0jkankL.js"
	},
	"/assets/bike-vwmBFcdL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"115-Ph/LSqWTe7CDQHFu0D/tqyHJVqU\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 277,
		"path": "../public/assets/bike-vwmBFcdL.js"
	},
	"/assets/badge-CQ97VgVR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"304-jNmkPziwmdZKUUVWMaUv/8NV4kw\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 772,
		"path": "../public/assets/badge-CQ97VgVR.js"
	},
	"/assets/cart-BleVmdg8.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1da1-/EfPzFfUzFncJrfokZ5j9EnFK20\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 7585,
		"path": "../public/assets/cart-BleVmdg8.js"
	},
	"/assets/admin.subcategories-C0ab6prt.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2301-Ad25BiFALWc9cse9A5GRkON6gv4\"",
		"mtime": "2026-09-25T15:39:15.482Z",
		"size": 8961,
		"path": "../public/assets/admin.subcategories-C0ab6prt.js"
	},
	"/assets/checkout-DGGNMddU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7893-MmUehdb/aeSMk0y1iKFUNMRsqxs\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 30867,
		"path": "../public/assets/checkout-DGGNMddU.js"
	},
	"/assets/admin.banners-D3-BCml4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1af1-i4y/VQAi4sQh8wvDUh3/b8dIDgY\"",
		"mtime": "2026-09-25T15:39:15.480Z",
		"size": 6897,
		"path": "../public/assets/admin.banners-D3-BCml4.js"
	},
	"/assets/admin.reports-Bduyi3wf.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5db18-jXCSjd2IolSf3f+434U5bZy4IqY\"",
		"mtime": "2026-09-25T15:39:15.481Z",
		"size": 383768,
		"path": "../public/assets/admin.reports-Bduyi3wf.js"
	},
	"/assets/client-BhOzVawn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"35c0e-MW1ko9o6j/1hTOdGI28YBhYPb8g\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 220174,
		"path": "../public/assets/client-BhOzVawn.js"
	},
	"/assets/category._slug-Bjhr1pKP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1646-cFdTsA0wC2olzZSRfsf/7ieIEr8\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 5702,
		"path": "../public/assets/category._slug-Bjhr1pKP.js"
	},
	"/assets/Mana Santa Title-DqZPVoko.jpg": {
		"type": "image/jpeg",
		"etag": "\"842f7-kT9jfyPPFySzN6EU45BADolftAI\"",
		"mtime": "2026-09-25T15:39:15.488Z",
		"size": 541431,
		"path": "../public/assets/Mana Santa Title-DqZPVoko.jpg"
	},
	"/assets/combo-item-display-DK7c1xX4.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1df-eljPBR/KLKqD6bWdX3dXWNeFGd8\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 479,
		"path": "../public/assets/combo-item-display-DK7c1xX4.js"
	},
	"/assets/comboAdmin.functions-Dc5xAeFT.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"da-QIzc7k2ZymWqYwDepkbZKsXXHjY\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 218,
		"path": "../public/assets/comboAdmin.functions-Dc5xAeFT.js"
	},
	"/assets/createServerFn-DKozGXLx.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1142-iRBigoRK7yIh6l4vxNaJKvIPknQ\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 4418,
		"path": "../public/assets/createServerFn-DKozGXLx.js"
	},
	"/assets/dialog-xAyzIq8_.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a5d-GHSQnf6ooqWIUVHQy+8LT1oD9cg\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 6749,
		"path": "../public/assets/dialog-xAyzIq8_.js"
	},
	"/assets/dist-BMMoKj1l.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"827b-cI6lR5CzETrGtXG/WHxgJliTDz4\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 33403,
		"path": "../public/assets/dist-BMMoKj1l.js"
	},
	"/assets/dist-CDMoAvWy.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2bf-m4C4B16NHUJIRJx/7E8zalPDnv4\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 703,
		"path": "../public/assets/dist-CDMoAvWy.js"
	},
	"/assets/es2015-DQfMs7SU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"723c-qU27ip2rTGvGjU9vXkP8RBjtwD8\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 29244,
		"path": "../public/assets/es2015-DQfMs7SU.js"
	},
	"/assets/daily-combo-gCUaJ3Tw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"131d-ZzeizE70WOha+QswEYi7DFYHI94\"",
		"mtime": "2026-09-25T15:39:15.483Z",
		"size": 4893,
		"path": "../public/assets/daily-combo-gCUaJ3Tw.js"
	},
	"/assets/eye-B9hkJd8e.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"26e-JRoN8RWY52BLggsVz9zDlcId+Fs\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 622,
		"path": "../public/assets/eye-B9hkJd8e.js"
	},
	"/assets/forgot-password-CIxmKyRE.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fe5-6FA5v8Pkj+FT6QYs40vMcii7lUo\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 4069,
		"path": "../public/assets/forgot-password-CIxmKyRE.js"
	},
	"/assets/format-CA24X11b.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"f1-BJVNHHAFrohS89sP8IlCaHomcOE\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 241,
		"path": "../public/assets/format-CA24X11b.js"
	},
	"/assets/image-BGi3y4uO.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"102-Ouhdtp/DIxfFjZy1YWgA1/LwPQI\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 258,
		"path": "../public/assets/image-BGi3y4uO.js"
	},
	"/assets/index-DZil6VRp.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6d299-pBBi/E2IB5KQ92v92NgIX8cumwY\"",
		"mtime": "2026-09-25T15:39:15.479Z",
		"size": 447129,
		"path": "../public/assets/index-DZil6VRp.js"
	},
	"/assets/input-BeUvSeso.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"268-pAtH0/uqmxNthmtedk4khkWj+sI\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 616,
		"path": "../public/assets/input-BeUvSeso.js"
	},
	"/assets/invariant-DEEwAagU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"3c-eVh/3DMi1s3cxf4N/OJar+ew1jA\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 60,
		"path": "../public/assets/invariant-DEEwAagU.js"
	},
	"/assets/kirana-essentials-Ck8IR6B1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5e8-0PJfqQbv7amWjF1cnYLdl5JYr38\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 1512,
		"path": "../public/assets/kirana-essentials-Ck8IR6B1.js"
	},
	"/assets/label-CkfWQfB3.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2a8-AS4yBJsG6Hrw1HqvskajdXZoeIU\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 680,
		"path": "../public/assets/label-CkfWQfB3.js"
	},
	"/assets/layout-dashboard-DviqxN9G.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1a1-sWgK52w7eivF58LOdRMAzcZ+Iak\"",
		"mtime": "2026-09-25T15:39:15.484Z",
		"size": 417,
		"path": "../public/assets/layout-dashboard-DviqxN9G.js"
	},
	"/assets/link-DaDJSVYB.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5b3e-Ct3XonvfaJ4kzuMpCtorBLci+o0\"",
		"mtime": "2026-09-25T15:39:15.485Z",
		"size": 23358,
		"path": "../public/assets/link-DaDJSVYB.js"
	},
	"/assets/loader-circle-3q8KCjP1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"85-A7DDDGxXlEkLzAPCV9jcYOcQ4LI\"",
		"mtime": "2026-09-25T15:39:15.485Z",
		"size": 133,
		"path": "../public/assets/loader-circle-3q8KCjP1.js"
	},
	"/assets/minus-CHXxD7UK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"6a-ySDGmsPX/YrxC1y3bp4Cjg/rYfc\"",
		"mtime": "2026-09-25T15:39:15.485Z",
		"size": 106,
		"path": "../public/assets/minus-CHXxD7UK.js"
	},
	"/assets/notifyOrder.functions-B37yi7hG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"15b-2t89uvvsYS0S+go0qJtxWDbJ+ns\"",
		"mtime": "2026-09-25T15:39:15.485Z",
		"size": 347,
		"path": "../public/assets/notifyOrder.functions-B37yi7hG.js"
	},
	"/assets/ManaSantha_Logo-DHtIdeVI.jpeg": {
		"type": "image/jpeg",
		"etag": "\"2a34bb-CyenopO9jO3G5nE+rveMSli+MPY\"",
		"mtime": "2026-09-25T15:39:15.488Z",
		"size": 2766011,
		"path": "../public/assets/ManaSantha_Logo-DHtIdeVI.jpeg"
	},
	"/assets/orders-BabhDgA0.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4c44-puaB0aDY8nF6thp273WzAScJ3+U\"",
		"mtime": "2026-09-25T15:39:15.485Z",
		"size": 19524,
		"path": "../public/assets/orders-BabhDgA0.js"
	},
	"/assets/package-DtzW_EHR.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"169-9FR6Twx1SKWZmkqWWH6gm/Zbla4\"",
		"mtime": "2026-09-25T15:39:15.485Z",
		"size": 361,
		"path": "../public/assets/package-DtzW_EHR.js"
	},
	"/assets/pencil-Ccy0l0B1.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"109-4IGizEtxvD4RvxO3Ql3eHuUglxM\"",
		"mtime": "2026-09-25T15:39:15.485Z",
		"size": 265,
		"path": "../public/assets/pencil-Ccy0l0B1.js"
	},
	"/assets/plus-8-j3c8fP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8e-sTgy+8r4IVt+kDHKemv8TD9QovM\"",
		"mtime": "2026-09-25T15:39:15.485Z",
		"size": 142,
		"path": "../public/assets/plus-8-j3c8fP.js"
	},
	"/assets/product-storage-BnJdtFed.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"7f1-m4SOQNJPCmZyoCV14YAK85MsVNU\"",
		"mtime": "2026-09-25T15:39:15.485Z",
		"size": 2033,
		"path": "../public/assets/product-storage-BnJdtFed.js"
	},
	"/assets/product._slug-BQiiHc4r.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"23fa-TJGwZ2iPyyQYBJIVKSiSsXAeE1A\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 9210,
		"path": "../public/assets/product._slug-BQiiHc4r.js"
	},
	"/assets/qss-Bqk2G4CH.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1bc-2N+JPG3965eWSB0QcbrDwgkqrgU\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 444,
		"path": "../public/assets/qss-Bqk2G4CH.js"
	},
	"/assets/product-availability-D0Jl-gfr.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1334-sqH0HDQ3wvjd73g4GqDFSdXceXw\"",
		"mtime": "2026-09-25T15:39:15.485Z",
		"size": 4916,
		"path": "../public/assets/product-availability-D0Jl-gfr.js"
	},
	"/assets/react-dom-BrzbrZAU.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"dd5-lVeUtFJpFJaDM1ry6Vo27tatJbw\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 3541,
		"path": "../public/assets/react-dom-BrzbrZAU.js"
	},
	"/assets/resetPasswordByPhone.functions-BUee2sed.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e3-Wk09Dp9UK4MG63IXptwvYDhX0sY\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 227,
		"path": "../public/assets/resetPasswordByPhone.functions-BUee2sed.js"
	},
	"/assets/redirect-Dhm19zUi.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1f4-ePZWCXP5uehkmkGMkMl5xDch+/Y\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 500,
		"path": "../public/assets/redirect-Dhm19zUi.js"
	},
	"/assets/root-DLTE-HSj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"20-vSYConOtSP6ciwr9zKsPixNwWmc\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 32,
		"path": "../public/assets/root-DLTE-HSj.js"
	},
	"/assets/search-CYuSx6xG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"726-APorqfe/Zf38BVzEOkk7HcpCIyM\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 1830,
		"path": "../public/assets/search-CYuSx6xG.js"
	},
	"/assets/routes-Cxg0bNGZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"651e-oBEXJC7PwWpC94nZDrafdvXj+ks\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 25886,
		"path": "../public/assets/routes-Cxg0bNGZ.js"
	},
	"/assets/search-CbZO5tdQ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a3-Ag+EMIg0Z00KUdCMnGttktMR1no\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 163,
		"path": "../public/assets/search-CbZO5tdQ.js"
	},
	"/assets/shield-check-CxbNsZBG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"135-RsBmjXr3RAN2i4EOhOAVIqhs4Ag\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 309,
		"path": "../public/assets/shield-check-CxbNsZBG.js"
	},
	"/assets/select-BZ5dxN-A.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"5796-3xFLYCl/BtbXbolST5ALLEFQSaw\"",
		"mtime": "2026-09-25T15:39:15.486Z",
		"size": 22422,
		"path": "../public/assets/select-BZ5dxN-A.js"
	},
	"/assets/shop-fresh-DW3RXTBn.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"54b-+xfVZOtiJgBWQQkvAI9vcJQIHgc\"",
		"mtime": "2026-09-25T15:39:15.487Z",
		"size": 1355,
		"path": "../public/assets/shop-fresh-DW3RXTBn.js"
	},
	"/assets/shopping-bag-D35RETc9.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"149-qQvtPijdjixrdeVWpGOUjTKe3LU\"",
		"mtime": "2026-09-25T15:39:15.487Z",
		"size": 329,
		"path": "../public/assets/shopping-bag-D35RETc9.js"
	},
	"/assets/hero_banner-DiGOEkg3.png": {
		"type": "image/png",
		"etag": "\"215a87-sCuWQuEt0th1RMBbFncl+oUKo4M\"",
		"mtime": "2026-09-25T15:39:15.489Z",
		"size": 2185863,
		"path": "../public/assets/hero_banner-DiGOEkg3.png"
	},
	"/assets/store-BfUBBVil.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1e7-nHc6UUIE6mKoInMxGvcRBY7hKQU\"",
		"mtime": "2026-09-25T15:39:15.487Z",
		"size": 487,
		"path": "../public/assets/store-BfUBBVil.js"
	},
	"/assets/styles-CkgRJltA.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1bd74-CzNjRRVUVFVCFWTAZNApNqwKuvg\"",
		"mtime": "2026-09-25T15:39:15.494Z",
		"size": 114036,
		"path": "../public/assets/styles-CkgRJltA.css"
	},
	"/assets/table-Cr5hUUiM.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"667-w9u+PSkELx7pkGxw3v+qasrTknM\"",
		"mtime": "2026-09-25T15:39:15.487Z",
		"size": 1639,
		"path": "../public/assets/table-Cr5hUUiM.js"
	},
	"/assets/tag-lM_ZaZYS.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13b-w0zHIXbQXFW6aDcCgRVSE5/1MPE\"",
		"mtime": "2026-09-25T15:39:15.487Z",
		"size": 315,
		"path": "../public/assets/tag-lM_ZaZYS.js"
	},
	"/assets/mobile_hero_image-CjM9wgD4.png": {
		"type": "image/png",
		"etag": "\"224275-9Nal17Sk1HuH7FyXWhyF0qUXpP8\"",
		"mtime": "2026-09-25T15:39:15.492Z",
		"size": 2245237,
		"path": "../public/assets/mobile_hero_image-CjM9wgD4.png"
	},
	"/assets/trash-2-B4JP1OqP.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"13d-26F9Rs5EgmkGeyGa+EAtRZ5m1L4\"",
		"mtime": "2026-09-25T15:39:15.487Z",
		"size": 317,
		"path": "../public/assets/trash-2-B4JP1OqP.js"
	},
	"/assets/trending-up-XVrnoTeK.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"a4-dIUkCm9KZyx1meeY2h+W42FE2rk\"",
		"mtime": "2026-09-25T15:39:15.487Z",
		"size": 164,
		"path": "../public/assets/trending-up-XVrnoTeK.js"
	},
	"/assets/triangle-alert-DFWeEyTj.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"fe-UFpZ+y71pvqH+22BVvQM7lINwLA\"",
		"mtime": "2026-09-25T15:39:15.487Z",
		"size": 254,
		"path": "../public/assets/triangle-alert-DFWeEyTj.js"
	},
	"/assets/truck-gmmRmQOL.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"18b-GiTjkr9RjyMk/2Zvbetx7O8G/G4\"",
		"mtime": "2026-09-25T15:39:15.487Z",
		"size": 395,
		"path": "../public/assets/truck-gmmRmQOL.js"
	},
	"/assets/updateOrderStatus.functions-D-Lw36Ne.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e0-EE5CB3qOZfIjVmj/AhM0KWJEg9o\"",
		"mtime": "2026-09-25T15:39:15.487Z",
		"size": 224,
		"path": "../public/assets/updateOrderStatus.functions-D-Lw36Ne.js"
	},
	"/assets/useMutation-DKSPDrNX.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"8c5-BlQkRWi950FCpmknWEFXfoyZ+d4\"",
		"mtime": "2026-09-25T15:39:15.488Z",
		"size": 2245,
		"path": "../public/assets/useMutation-DKSPDrNX.js"
	},
	"/assets/useQuery-CDO9p0Wb.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2256-SSKR0n3/Xu5rFstdJoPNXyS3TTI\"",
		"mtime": "2026-09-25T15:39:15.488Z",
		"size": 8790,
		"path": "../public/assets/useQuery-CDO9p0Wb.js"
	},
	"/assets/users-Db70CZ92.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"127-rR8iX+d/1rAGbvNT5FBkw0Wnkd0\"",
		"mtime": "2026-09-25T15:39:15.488Z",
		"size": 295,
		"path": "../public/assets/users-Db70CZ92.js"
	},
	"/assets/wishlist-Ip1BwaVZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"53b-dk0ZZ5H7gXrWjFSuhUWJtsBGVVg\"",
		"mtime": "2026-09-25T15:39:15.488Z",
		"size": 1339,
		"path": "../public/assets/wishlist-Ip1BwaVZ.js"
	},
	"/assets/images/product-placeholder.png": {
		"type": "image/png",
		"etag": "\"38781-XhadbGl+pKuN8CExMFKfV5lJY/g\"",
		"mtime": "2026-09-25T15:39:16.738Z",
		"size": 231297,
		"path": "../public/assets/images/product-placeholder.png"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_1ELVq5 = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_1ELVq5
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
