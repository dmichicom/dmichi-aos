# D'Michi AOS

Adds Animate On Scroll (AOS) support to Gutenberg blocks.

This plugin integrates AOS (Animate On Scroll) into the WordPress block editor,
allowing you to apply scroll-based animations to blocks without writing code.

## Features

- Adds animation controls to Gutenberg blocks
- Supports AOS animations
- Easy configuration in the block sidebar
- Works with most blocks
- No coding required

## Installation

### From WordPress.org

1. Go to Plugins → Add New
2. Search for **D'Michi AOS**
3. Click Install
4. Activate the plugin

### Manual installation

1. Download the plugin zip
2. Go to Plugins → Add New → Upload Plugin
3. Upload the zip file
4. Activate the plugin

## Usage

1. Edit a post or page in the block editor
2. Select a block
3. Open the block settings panel
4. Configure the animation options
5. Save the post

Animations will run automatically when the block enters the viewport.

## Requirements

- WordPress 6.2 or later
- PHP 7.4 or later

## Development

Install dependencies:

```bash
npm install
composer install
```

Build the plugin:

```bash
npm run build
```

Create a distributable zip:

```bash
npm run plugin-zip
```

## License

GPL v2 or later

This plugin includes AOS (Animate On Scroll).

AOS is licensed under the MIT License.

Copyright (c) 2020 Michal Sajnóg

## Author

D'Michi
