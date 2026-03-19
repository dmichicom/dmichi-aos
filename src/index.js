import { addFilter } from '@wordpress/hooks';
import { InspectorControls } from '@wordpress/block-editor';
import { useSelect } from '@wordpress/data';
import {
	PanelBody,
	SelectControl,
	TextControl,
	ToggleControl,
} from '@wordpress/components';
import { __ } from '@wordpress/i18n';

const dmichiAosAddAttributes = ( settings ) => {
	settings.attributes = {
		...settings.attributes,
		dataAosCategory: {
			type: 'string',
			default: 'none',
		},
		dataAosType: {
			type: 'string',
			default: 'none',
		},
		dataAosOffset: {
			type: 'string',
			default: '',
		},
		dataAosDelay: {
			type: 'string',
			default: '',
		},
		dataAosDuration: {
			type: 'string',
			default: '',
		},
		dataAosEasing: {
			type: 'string',
			default: 'default',
		},
		dataAosMirror: {
			type: 'boolean',
			default: false,
		},
		dataAosOnce: {
			type: 'boolean',
			default: false,
		},
		dataAosAnchorPlacement: {
			type: 'string',
			default: 'default',
		},
	};

	return settings;
};

addFilter(
	'blocks.registerBlockType',
	'dmichi/aos/add-attributes',
	dmichiAosAddAttributes
);

function dmichiAosAddInspector( BlockEdit ) {
	return ( props ) => {
		const postType = useSelect(
			( select ) => select( 'core/editor' ).getCurrentPostType(),
			[]
		);

		// NO aplicar en navegación
		if ( postType === 'wp_navigation' ) {
			return <BlockEdit { ...props } />;
		}

		const { attributes, setAttributes } = props;

		const categoryOptions = [
			{ label: __( 'None', 'dmichi-aos' ), value: 'none' },
			{ label: __( 'Fade', 'dmichi-aos' ), value: 'fade' },
			{ label: __( 'Flip', 'dmichi-aos' ), value: 'flip' },
			{ label: __( 'Slide', 'dmichi-aos' ), value: 'slide' },
			{ label: __( 'Zoom', 'dmichi-aos' ), value: 'zoom' },
		];

		const typeOptions = {
			fade: [
				{ label: __( 'Fade In', 'dmichi-aos' ), value: 'fade' },
				{ label: __( 'Fade Up', 'dmichi-aos' ), value: 'fade-up' },
				{ label: __( 'Fade Down', 'dmichi-aos' ), value: 'fade-down' },
				{ label: __( 'Fade Left', 'dmichi-aos' ), value: 'fade-left' },
				{
					label: __( 'Fade Right', 'dmichi-aos' ),
					value: 'fade-right',
				},
				{
					label: __( 'Fade Up Left', 'dmichi-aos' ),
					value: 'fade-up-left',
				},
				{
					label: __( 'Fade Up Right', 'dmichi-aos' ),
					value: 'fade-up-right',
				},
				{
					label: __( 'Fade Down Left', 'dmichi-aos' ),
					value: 'fade-down-left',
				},
				{
					label: __( 'Fade Down Right', 'dmichi-aos' ),
					value: 'fade-down-right',
				},
			],
			flip: [
				{ label: __( 'Flip Up', 'dmichi-aos' ), value: 'flip-up' },
				{ label: __( 'Flip Down', 'dmichi-aos' ), value: 'flip-down' },
				{ label: __( 'Flip Left', 'dmichi-aos' ), value: 'flip-left' },
				{
					label: __( 'Flip Right', 'dmichi-aos' ),
					value: 'flip-right',
				},
			],
			slide: [
				{ label: __( 'Slide Up', 'dmichi-aos' ), value: 'slide-up' },
				{
					label: __( 'Slide Down', 'dmichi-aos' ),
					value: 'slide-down',
				},
				{
					label: __( 'Slide Left', 'dmichi-aos' ),
					value: 'slide-left',
				},
				{
					label: __( 'Slide Right', 'dmichi-aos' ),
					value: 'slide-right',
				},
			],
			zoom: [
				{ label: __( 'Zoom In', 'dmichi-aos' ), value: 'zoom-in' },
				{
					label: __( 'Zoom In Up', 'dmichi-aos' ),
					value: 'zoom-in-up',
				},
				{
					label: __( 'Zoom In Down', 'dmichi-aos' ),
					value: 'zoom-in-down',
				},
				{
					label: __( 'Zoom In Left', 'dmichi-aos' ),
					value: 'zoom-in-left',
				},
				{
					label: __( 'Zoom In Right', 'dmichi-aos' ),
					value: 'zoom-in-right',
				},
				{ label: __( 'Zoom Out', 'dmichi-aos' ), value: 'zoom-out' },
				{
					label: __( 'Zoom Out Up', 'dmichi-aos' ),
					value: 'zoom-out-up',
				},
				{
					label: __( 'Zoom Out Down', 'dmichi-aos' ),
					value: 'zoom-out-down',
				},
				{
					label: __( 'Zoom Out Left', 'dmichi-aos' ),
					value: 'zoom-out-left',
				},
				{
					label: __( 'Zoom Out Right', 'dmichi-aos' ),
					value: 'zoom-out-right',
				},
			],
		};

		const easingOptions = [
			{ label: __( 'Default', 'dmichi-aos' ), value: 'default' },
			{ label: __( 'Ease', 'dmichi-aos' ), value: 'ease' },
			{ label: __( 'Ease In', 'dmichi-aos' ), value: 'ease-in' },
			{ label: __( 'Ease Out', 'dmichi-aos' ), value: 'ease-out' },
			{ label: __( 'Ease In Out', 'dmichi-aos' ), value: 'ease-in-out' },
			{
				label: __( 'Ease In Back', 'dmichi-aos' ),
				value: 'ease-in-back',
			},
			{
				label: __( 'Ease Out Back', 'dmichi-aos' ),
				value: 'ease-out-back',
			},
			{
				label: __( 'Ease In Out Back', 'dmichi-aos' ),
				value: 'ease-in-out-back',
			},
			{
				label: __( 'Ease In Sine', 'dmichi-aos' ),
				value: 'ease-in-sine',
			},
			{
				label: __( 'Ease Out Sine', 'dmichi-aos' ),
				value: 'ease-out-sine',
			},
			{
				label: __( 'Ease In Out Sine', 'dmichi-aos' ),
				value: 'ease-in-out-sine',
			},
			{
				label: __( 'Ease In Quad', 'dmichi-aos' ),
				value: 'ease-in-quad',
			},
			{
				label: __( 'Ease Out Quad', 'dmichi-aos' ),
				value: 'ease-out-quad',
			},
			{
				label: __( 'Ease In Out Quad', 'dmichi-aos' ),
				value: 'ease-in-out-quad',
			},
			{
				label: __( 'Ease In Cubic', 'dmichi-aos' ),
				value: 'ease-in-cubic',
			},
			{
				label: __( 'Ease Out Cubic', 'dmichi-aos' ),
				value: 'ease-out-cubic',
			},
			{
				label: __( 'Ease In Out Cubic', 'dmichi-aos' ),
				value: 'ease-in-out-cubic',
			},
			{
				label: __( 'Ease In Quart', 'dmichi-aos' ),
				value: 'ease-in-quart',
			},
			{
				label: __( 'Ease Out Quart', 'dmichi-aos' ),
				value: 'ease-out-quart',
			},
			{
				label: __( 'Ease In Out Quart', 'dmichi-aos' ),
				value: 'ease-in-out-quart',
			},
		];

		const anchorPlacementOptions = [
			{ label: __( 'Default', 'dmichi-aos' ), value: 'default' },
			{ label: __( 'Top Bottom', 'dmichi-aos' ), value: 'top-bottom' },
			{ label: __( 'Top Center', 'dmichi-aos' ), value: 'top-center' },
			{ label: __( 'Top Top', 'dmichi-aos' ), value: 'top-top' },
			{
				label: __( 'Center Bottom', 'dmichi-aos' ),
				value: 'center-bottom',
			},
			{
				label: __( 'Center Center', 'dmichi-aos' ),
				value: 'center-center',
			},
			{ label: __( 'Center Top', 'dmichi-aos' ), value: 'center-top' },
			{
				label: __( 'Bottom Bottom', 'dmichi-aos' ),
				value: 'bottom-bottom',
			},
			{
				label: __( 'Bottom Center', 'dmichi-aos' ),
				value: 'bottom-center',
			},
			{ label: __( 'Bottom Top', 'dmichi-aos' ), value: 'bottom-top' },
		];

		const currentTypeOptions =
			typeOptions[ attributes.dataAosCategory ] || [];

		return (
			<>
				<BlockEdit { ...props } />
				<InspectorControls>
					<PanelBody
						title={ __( 'Animate on scroll', 'dmichi-aos' ) }
					>
						<SelectControl
							label={ __( 'Category', 'dmichi-aos' ) }
							value={ attributes.dataAosCategory }
							options={ categoryOptions }
							onChange={ ( value ) =>
								setAttributes( {
									dataAosCategory: value,
									dataAosType:
										value === 'none'
											? 'none'
											: typeOptions[ value ][ 0 ].value,
								} )
							}
							__next40pxDefaultSize
							__nextHasNoMarginBottom
						/>
						{ attributes.dataAosCategory !== 'none' && (
							<>
								<SelectControl
									label={ __( 'Type', 'dmichi-aos' ) }
									value={ attributes.dataAosType }
									options={ currentTypeOptions }
									onChange={ ( value ) =>
										setAttributes( { dataAosType: value } )
									}
									__next40pxDefaultSize
									__nextHasNoMarginBottom
								/>
								<TextControl
									label={ __( 'Offset', 'dmichi-aos' ) }
									value={ attributes.dataAosOffset }
									autoComplete="off"
									onChange={ ( value ) =>
										setAttributes( {
											dataAosOffset: value,
										} )
									}
									__next40pxDefaultSize
									__nextHasNoMarginBottom
								/>
								<TextControl
									label={ __( 'Delay', 'dmichi-aos' ) }
									value={ attributes.dataAosDelay }
									autoComplete="off"
									onChange={ ( value ) =>
										setAttributes( { dataAosDelay: value } )
									}
									__next40pxDefaultSize
									__nextHasNoMarginBottom
								/>
								<TextControl
									label={ __( 'Duration', 'dmichi-aos' ) }
									value={ attributes.dataAosDuration }
									autoComplete="off"
									onChange={ ( value ) =>
										setAttributes( {
											dataAosDuration: value,
										} )
									}
									__next40pxDefaultSize
									__nextHasNoMarginBottom
								/>
								<SelectControl
									label={ __( 'Easing', 'dmichi-aos' ) }
									value={ attributes.dataAosEasing }
									options={ easingOptions }
									onChange={ ( value ) =>
										setAttributes( {
											dataAosEasing: value,
										} )
									}
									__next40pxDefaultSize
									__nextHasNoMarginBottom
								/>
								<SelectControl
									label={ __(
										'Anchor Placement',
										'dmichi-aos'
									) }
									value={ attributes.dataAosAnchorPlacement }
									options={ anchorPlacementOptions }
									onChange={ ( value ) =>
										setAttributes( {
											dataAosAnchorPlacement: value,
										} )
									}
									__next40pxDefaultSize
									__nextHasNoMarginBottom
								/>
								<ToggleControl
									label={ __( 'Mirror', 'dmichi-aos' ) }
									checked={ attributes.dataAosMirror }
									onChange={ ( value ) =>
										setAttributes( {
											dataAosMirror: value,
										} )
									}
									__nextHasNoMarginBottom
								/>
								<ToggleControl
									label={ __( 'Once', 'dmichi-aos' ) }
									checked={ attributes.dataAosOnce }
									onChange={ ( value ) =>
										setAttributes( { dataAosOnce: value } )
									}
									__nextHasNoMarginBottom
								/>
							</>
						) }
					</PanelBody>
				</InspectorControls>
			</>
		);
	};
}

addFilter(
	'editor.BlockEdit',
	'dmichi/aos/add-inspector',
	dmichiAosAddInspector
);
