# workers27ex

 Version: 0.9.1

 Author  :

 date    : 2026/05/16
 
 update  :

***
### Summary

Workers + D1  , API example

***
### Setting


***
* table: schema.sql

***
* test-code

```
#add
node test\test_bm_add.js
#list
node test\test_bm_list.js
#delete
node test\test_bm_del.js
```
***
* wrangler.jsonc

```
{
	"$schema": "node_modules/wrangler/config-schema.json",
	"name": "workers27",
	"main": "src/index.ts",
	"compatibility_date": "2026-05-14",
	"observability": {
		"enabled": true
	},
	"upload_source_maps": true,
	"compatibility_flags": [
		"nodejs_compat"
	],
	/**
	 * Smart Placement
	 * https://developers.cloudflare.com/workers/configuration/smart-placement/#smart-placement
	 */
	// "placement": {  "mode": "smart" }
	/**
	 * Bindings
	 * Bindings allow your Worker to interact with resources on the Cloudflare Developer Platform, including
	 * databases, object storage, AI inference, real-time communication and more.
	 * https://developers.cloudflare.com/workers/runtime-apis/bindings/
	 */
	/**
	 * Environment Variables
	 * https://developers.cloudflare.com/workers/wrangler/configuration/#environment-variables
	 * Note: Use secrets to store sensitive data.
	 * https://developers.cloudflare.com/workers/configuration/secrets/
	 */
	"vars": { 
		"MY_VARIABLE": "production_value" ,
		"API_KEI": "123"
  },	
	/**
	 * Static Assets
	 * https://developers.cloudflare.com/workers/static-assets/binding/
	 */
	// "assets": {  "directory": "./public/",  "binding": "ASSETS" }
	/**
	 * Service Bindings (communicate between multiple Workers)
	 * https://developers.cloudflare.com/workers/wrangler/configuration/#service-bindings
	 */
	// "services": [  {   "binding": "MY_SERVICE",   "service": "my-service"  } ]
	"d1_databases": [
    {
      "binding": "DB",
      "database_name": "",
      "database_id": ""
    }
  ]
}

```
***
### blog 

***

