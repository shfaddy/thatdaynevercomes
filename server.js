#!/usr/bin/env node

import Song from '@shfaddy/thatdaynevercomes/song';

export default await ( new class Server {

cache = new Map;

constructor ( manifest = new Song ) {

this .manifest = manifest;
this .app = manifest .app = this .constructor .main .bind ( this );

}; // this .constructor

async start () {

if ( typeof this .manifest ?.$_setup !== 'undefined' )
await this .app ( Symbol .for ( 'setup' ) );

return this .app;

}; // this .start

static async main ( ... argv ) {

const process = {};

process .argv = argv .slice ( 1 );
process .service = argv [ 0 ];
process .handle = this .constructor .handle ( process .service );
process .provider = await this .manifest [ process .handle ];

if ( process .provider === undefined )
return typeof this .manifest .$_main !== 'undefined' ? await this .app ( Symbol .for ( 'main' ), ... argv ) : undefined;

try {

return await this [ typeof process .provider ] ( process );

} catch ( error ) {

throw error;

}

}; // this .constructor .main

get boolean () { return this .constructor .primitive };
get number () { return this .constructor .primitive };
get string () { return this .constructor .primitive };
get symbol () { return this .constructor .primitive };

static primitive = ( { provider } )  => provider;

async object ( process ) {

if ( ! this .cache .has ( process .provider ) ) {

const subapp = new this .constructor ( process .provider );

this .cache .set ( process .provider, subapp );

await subapp .start ();

}

return this .cache .get ( process .provider ) .app ( ... process .argv );

};

function = process => process .provider .call ( this .manifest, ... process .argv );

static handle = service => typeof service === 'symbol' ? '$_' + Symbol .keyFor ( service ) : '$' + service;

} )
.start ()
.catch ( error => console .error ( error ) );
