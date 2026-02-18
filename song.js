import Writer from '@shfaddy/thatdaynevercomes/writer';

export default class Song extends Writer {

[ '$#' ] = ( ... title ) => this .title = `// SONG: ${ title .join ( ' ' ) }`;

$tempo = value => `t 0 ${ value }`;

$time ( signature ) {

const [ measure, notes ] = signature .split ( '/' );

Object .assign ( this, { measure, notes } );

return 'v 4';

};

$key = value => `i "key" 0 0 ${ value }`;

[ '$##' ] = ( ... value ) => `// SAMPLE: ${ value .join ( ' ' ) }`;

[ '$###' ] = ( ... value ) => `// INSTRUMENT: ${ this .instrument = value .join ( ' ' ) }`;

[ '$```track' ] = ( this .track = new class Track extends this .constructor .Score {

time = 0;

$distance = value => { this .push ( `DISTANCE: ${ this .distance = value }` ) };

[ '$```' ] = () => [ '/*', ... this .splice ( 0 ), '*/' ] .join ( '\n' );

} ( this ) );

[ '$####' ] = ( ... value ) => `// NOTE: ${ this .note = value .join ( ' ' ) }`;

[ '$```note' ] = new class Note extends this .constructor .Score {

$tone = value => { this .push ( `TONE: ${ this .tone = value }` ) };

$duration ( value ) {

if ( value !== '.' ) {

const division = value .split ( '/' );

this .duration = parseFloat ( division .shift () ) / parseFloat ( division .shift () );

}

this .push ( `DURATION: ${ value }` );

};

[ '$```' ] () {

const { time } = this .sound .track;

this .sound .track .time += this .duration;

return [

'/*', ... this .splice ( 0 ), '*/',
`i "${ this .sound .instrument }" ${ time } ${ this .duration } ${ this .tone } ${ this .sound .track .distance }`

] .join ( '\n' );

};

} ( this );

static Score = class Score extends Array {

constructor ( sound ) { super (); this .sound = sound };

$_main = () => this .sound .$_main = this;

};

};
