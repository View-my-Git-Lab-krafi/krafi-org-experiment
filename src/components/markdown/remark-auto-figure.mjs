// Remark plugin to auto-wrap markdown images in Figure component
import { visit } from 'unist-util-visit';

export function remarkAutoFigure() {
  return function (tree) {
    visit(tree, 'image', (node, index, parent) => {
      // Create a custom MDX element that will render as Figure
      const figureNode = {
        type: 'mdxJsxFlowElement',
        name: 'Figure',
        attributes: [
          { type: 'mdxJsxAttribute', name: 'src', value: node.url },
          { type: 'mdxJsxAttribute', name: 'alt', value: node.alt || '' },
          ...(node.title ? [{ type: 'mdxJsxAttribute', name: 'caption', value: node.title }] : []),
        ],
        children: [],
      };

      // Replace the image node with the figure element
      parent.children.splice(index, 1, figureNode);
    });
  };
}
