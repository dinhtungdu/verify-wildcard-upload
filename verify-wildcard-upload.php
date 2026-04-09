<?php
/**
 * Plugin Name: Verify Wildcard Upload
 * Description: Test block to verify allowedTypes=['*'] works in MediaUpload/MediaUploadModal.
 * Version: 0.1.0
 */

add_action( 'init', function () {
	register_block_type(
		'verify/wildcard-upload',
		array(
			'editor_script' => 'verify-wildcard-upload-editor',
			'title'         => 'Wildcard Upload Test',
		)
	);
} );

add_action( 'enqueue_block_editor_assets', function () {
	wp_register_script(
		'verify-wildcard-upload-editor',
		plugins_url( 'editor.js', __FILE__ ),
		array(
			'wp-blocks',
			'wp-block-editor',
			'wp-components',
			'wp-element',
			'wp-i18n',
		),
		filemtime( plugin_dir_path( __FILE__ ) . 'editor.js' ),
		true
	);
} );
