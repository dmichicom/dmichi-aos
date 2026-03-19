<?php
/**
 * Plugin Name: D'Michi AOS
 * Plugin URI: https://github.com/dmichicom/dmichi-aos
 * Description: Adds Animate On Scroll (AOS) support to Gutenberg blocks, allowing easy scroll-based animations in WordPress without coding.
 * Author: D'Michi
 * Author URI: https://www.dmichi.com/
 * Version: 1.0.0
 * License: GPL-2.0-or-later
 * License URI: https://www.gnu.org/licenses/gpl-2.0.html
 * Requires at least: 6.2
 * Requires PHP: 7.4
 * Text Domain: dmichi-aos
 * Domain Path: /languages
 *
 * @package DMichi_AOS
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Enqueue scripts and styles for the block editor.
 *
 * Loads the AOS configuration script inside the Gutenberg editor
 * so animation attributes can be previewed while editing.
 *
 * @return void
 */
function dmichi_aos_enqueue_block_editor_assets() {
	$asset_file = include plugin_dir_path( __FILE__ ) . 'build/index.asset.php';

	wp_enqueue_script(
		'dmichi-aos-editor-scripts',
		plugin_dir_url( __FILE__ ) . 'build/index.js',
		$asset_file['dependencies'],
		$asset_file['version'],
		true
	);

	wp_set_script_translations(
		'dmichi-aos-editor-scripts',
		'dmichi-aos',
		plugin_dir_path( __FILE__ ) . 'languages'
	);
}

add_action( 'enqueue_block_editor_assets', 'dmichi_aos_enqueue_block_editor_assets' );

/**
 * Enqueue frontend scripts and styles.
 *
 * Loads the AOS library and initialization script on the frontend
 * so animations run when the page is viewed by visitors.
 *
 * @return void
 */
function dmichi_aos_wp_enqueue_scripts() {
	wp_enqueue_style(
		'aos-css',
		plugin_dir_url( __FILE__ ) . 'assets/aos.css',
		array(),
		filemtime( plugin_dir_path( __FILE__ ) . 'assets/aos.css' )
	);

	wp_enqueue_script(
		'aos-js',
		plugin_dir_url( __FILE__ ) . 'assets/aos.js',
		array(),
		filemtime( plugin_dir_path( __FILE__ ) . 'assets/aos.js' ),
		true
	);

	wp_add_inline_script(
		'aos-js',
		'window.addEventListener("load", function(){ AOS.init(); });'
	);
}
add_action( 'wp_enqueue_scripts', 'dmichi_aos_wp_enqueue_scripts' );

/**
 * Adds AOS animation attributes to rendered blocks.
 *
 * Injects data-aos attributes into block markup based on
 * the block settings selected in the editor.
 *
 * @param string $block_content The rendered block HTML.
 * @param array  $block The full block data array.
 *
 * @return string Modified block HTML with AOS attributes.
 */
function dmichi_aos_add_attributes( $block_content, $block ) {

	if ( empty( $block['attrs']['dataAosCategory'] ) ||
		'none' === $block['attrs']['dataAosCategory'] ) {
		return $block_content;
	}

	if ( empty( $block_content ) ) {
		return $block_content;
	}

	$attrs = $block['attrs'];

	$processor = new WP_HTML_Tag_Processor( $block_content );

	if ( $processor->next_tag() ) {

		$processor->set_attribute(
			'data-aos',
			esc_attr( $attrs['dataAosType'] )
		);

		if ( ! empty( $attrs['dataAosOffset'] ) ) {
			$processor->set_attribute(
				'data-aos-offset',
				esc_attr( $attrs['dataAosOffset'] )
			);
		}

		if ( ! empty( $attrs['dataAosDelay'] ) ) {
			$processor->set_attribute(
				'data-aos-delay',
				esc_attr( $attrs['dataAosDelay'] )
			);
		}

		if ( ! empty( $attrs['dataAosDuration'] ) ) {
			$processor->set_attribute(
				'data-aos-duration',
				esc_attr( $attrs['dataAosDuration'] )
			);
		}

		if ( ! empty( $attrs['dataAosEasing'] ) &&
			'default' !== $attrs['dataAosEasing'] ) {
			$processor->set_attribute(
				'data-aos-easing',
				esc_attr( $attrs['dataAosEasing'] )
			);
		}

		if ( ! empty( $attrs['dataAosMirror'] ) ) {
			$processor->set_attribute(
				'data-aos-mirror',
				'true'
			);
		}

		if ( ! empty( $attrs['dataAosOnce'] ) ) {
			$processor->set_attribute(
				'data-aos-once',
				'true'
			);
		}

		if ( ! empty( $attrs['dataAosAnchorPlacement'] ) &&
			'default' !== $attrs['dataAosAnchorPlacement'] ) {
			$processor->set_attribute(
				'data-aos-anchor-placement',
				esc_attr( $attrs['dataAosAnchorPlacement'] )
			);
		}

		return $processor->get_updated_html();
	}

	return $block_content;
}

add_filter( 'render_block', 'dmichi_aos_add_attributes', 10, 2 );
