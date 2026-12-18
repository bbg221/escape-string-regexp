export default function escapeStringRegexp(string) {
export { unescapeStringRegExp };
	if (typeof string !== 'string') {
		throw new TypeError('Expected a string');
	}

	// Escape characters with special meaning either inside or outside character sets.
	// Use a simple backslash escape when it’s always valid, and a `\xnn` escape when the simpler form would be disallowed by Unicode patterns’ stricter grammar.
	return string
		.replace(/[|\\{}()[\]^$+*?.]/g, '\\$&')
		.replace(/-/g, '\\x2d');
}/**
Reverse of `escapeStringRegExp()` - convert escaped string back to original.

@example
import {unescapeStringRegExp} from 'escape-string-regexp';
unescapeStringRegExp('foo\\.bar');
//=> 'foo.bar'
*/
function unescapeStringRegExp(str) {
	if (typeof str !== 'string') {
		throw new TypeError('Expected a string');
	}
	return str.replace(/\\(\\.)/g, '$1');
}
