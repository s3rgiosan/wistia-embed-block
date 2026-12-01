/**
 * WordPress dependencies
 */
import { __ } from '@wordpress/i18n';
import { registerBlockVariation } from '@wordpress/blocks';

/**
 * Internal dependencies
 */
import { Icon } from './icon';

registerBlockVariation('core/embed', {
	name: 'wistia',
	title: 'Wistia Embed',
	description: __('Embed a Wistia video.', 'wistia-embed-block'),
	icon: { src: Icon },
	// Channel share links use the "Wistia Channel" variation.
	patterns: [
		/https?:\/\/[^.]+\.(wistia\.com|wi\.st|wistia\.net)\/(medias\/|embed\/(?!channel\/)).*/,
	],
	attributes: {
		providerNameSlug: 'wistia',
		responsive: true,
		type: 'video',
	},
	isActive: (attributes) => attributes.providerNameSlug === 'wistia',
});

registerBlockVariation('core/embed', {
	name: 'wistia-channel',
	title: 'Wistia Channel',
	description: __('Embed a Wistia channel.', 'wistia-embed-block'),
	icon: { src: Icon },
	patterns: [/https?:\/\/[^.]+\.(wistia\.com|wistia\.net)\/embed\/channel\/.*/],
	attributes: {
		providerNameSlug: 'wistia-channel',
		responsive: true,
		type: 'rich',
	},
	isActive: (attributes) => attributes.providerNameSlug === 'wistia-channel',
});
