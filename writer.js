import { readFile, writeFile } from 'node:fs/promises';

export default class Interpreter {

score = [];

async $_setup () {

await this .app ( Symbol .for ( 'interpret' ), ... ( await readFile ( 'README.md', 'utf8' ) )
.trim () .split ( '\n' ) );

await writeFile ( 'index.sco', this .score .join ( '\n\n' ), 'utf8' );

};

async $_interpret ( line, ... text ) {

if ( line === undefined )
return;

if ( ( line = line .trim () ) .length )
await this .app ( ... line .split ( /\s+/ ) )
.then ( line => line ?.length ? this .score .push ( line ) : undefined );

return this .app ( Symbol .for ( 'interpret' ), ... text );

};

$_main = ( ... argv ) => `// ${ argv .join ( ' ' ) }`;

};
