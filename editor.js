( function () {
	var blocks = wp.blocks;
	var blockEditor = wp.blockEditor;
	var components = wp.components;
	var element = wp.element;

	var el = element.createElement;
	var Fragment = element.Fragment;
	var MediaUpload = blockEditor.MediaUpload;
	var InspectorControls = blockEditor.InspectorControls;
	var PanelBody = components.PanelBody;
	var Button = components.Button;
	var Notice = components.Notice;

	blocks.registerBlockType( 'verify/wildcard-upload', {
		title: 'Wildcard Upload Test',
		icon: 'upload',
		category: 'common',

		attributes: {
			// Array of { id, url, type, name }
			media: { type: 'array', default: [] },
		},

		edit: function ( props ) {
			var attributes = props.attributes;
			var setAttributes = props.setAttributes;
			var media = attributes.media || [];

			function onSelect( selection ) {
				// MediaUpload with multiple=true passes an array.
				var items = Array.isArray( selection ) ? selection : [ selection ];
				setAttributes( {
					media: items.map( function ( m ) {
						return {
							id: m.id,
							url: m.url,
							type: m.mime || m.type,
							name: m.filename || m.title,
						};
					} ),
				} );
			}

			return el(
				Fragment,
				null,
				el(
					InspectorControls,
					null,
					el(
						PanelBody,
						{ title: 'Wildcard Upload (allowedTypes=["*"])', initialOpen: true },
						el(
							'p',
							{ style: { fontSize: '12px', color: '#666', marginBottom: '8px' } },
							'Upload any file types — MIME validation should be skipped when allowedTypes=["*"]. Supports multiple selection.'
						),
						el( MediaUpload, {
							allowedTypes: [ '*' ],
							multiple: true,
							onSelect: onSelect,
							value: media.map( function ( m ) { return m.id; } ),
							render: function ( ref ) {
								return el(
									Button,
									{
										onClick: ref.open,
										variant: 'secondary',
										style: { width: '100%' },
									},
									media.length
										? '✅ Change files (' + media.length + ' selected)'
										: 'Select / Upload any files'
								);
							},
						} ),
						media.length > 0 && el(
							'ul',
							{ style: { margin: '8px 0 0', padding: 0, listStyle: 'none' } },
							media.map( function ( m ) {
								return el(
									'li',
									{
										key: m.id,
										style: {
											padding: '4px 8px',
											marginBottom: '4px',
											background: '#edfaed',
											borderRadius: '3px',
											fontSize: '12px',
										},
									},
									el( 'strong', null, m.name || String( m.id ) ),
									m.type && el(
										'span',
										{ style: { color: '#555', marginLeft: '6px' } },
										'(' + m.type + ')'
									)
								);
							} )
						)
					)
				),
				el(
					'div',
					{
						style: {
							padding: '16px',
							border: '2px dashed #999',
							borderRadius: '4px',
							textAlign: 'center',
							background: '#fafafa',
						},
					},
					media.length
						? el(
							Fragment,
							null,
							el( 'p', { style: { margin: '0 0 8px', fontWeight: 'bold' } },
								'✅ ' + media.length + ' file' + ( media.length > 1 ? 's' : '' ) + ' selected'
							),
							media.map( function ( m ) {
								return el(
									'p',
									{ key: m.id, style: { margin: '2px 0', fontSize: '12px', color: '#555' } },
									( m.name || String( m.id ) ) + ( m.type ? ' (' + m.type + ')' : '' )
								);
							} )
						)
						: el( 'p', { style: { margin: 0, color: '#999' } },
							'Wildcard Upload Test — use the inspector panel to pick files.'
						)
				)
			);
		},

		save: function () {
			return null;
		},
	} );
} )();
