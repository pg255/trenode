export const trenodeVersion = "0.0";
export const pageFormatVersion = 1;

export const emptyPage = {
	version: 1,
	scroll: {
		element: 'path',
		offset: 0,
	},
	mode: {
		mode: 'focus',
		node: [0],
		start: 0,
		end: 0,
	},
	nodes: [
		{
			content: '',
			closed: false,
			nodes: [],
		},
	],
};

export function getEmptyPage() {
	return structuredClone(emptyPage);
}
