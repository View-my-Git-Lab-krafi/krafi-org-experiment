// Remark plugin to auto-wrap markdown images in Figure component
import { visit } from "unist-util-visit";

/**
 * @typedef {Object} ImageNode
 * @property {'image'} type
 * @property {string} url
 * @property {string | null | undefined} alt
 * @property {string | null | undefined} title
 */

/**
 * @typedef {Object} MdxJsxAttribute
 * @property {'mdxJsxAttribute'} type
 * @property {string} name
 * @property {string} value
 */

/**
 * Auto-wraps markdown images in Figure components
 * @returns {import('unist-util-visit').Visitor<ImageNode>}
 */
export function remarkAutoFigure() {
  return function (tree) {
    /** @type {import('unist-util-visit').Visitor<ImageNode>} */
    const visitor = (node, index, parent) => {
      if (index === null || parent === null) return;

      /** @type {MdxJsxAttribute[]} */
      const attributes = [
        { type: "mdxJsxAttribute", name: "src", value: node.url },
        { type: "mdxJsxAttribute", name: "alt", value: node.alt ?? "" },
      ];

      if (node.title) {
        attributes.push({
          type: "mdxJsxAttribute",
          name: "caption",
          value: node.title,
        });
      }

      /** @type {import('unist').Parent & { type: 'mdxJsxFlowElement', name: 'Figure' }} */
      const figureNode = {
        type: "mdxJsxFlowElement",
        name: "Figure",
        attributes,
        children: [],
      };

      parent.children.splice(index, 1, figureNode);
    };

    visit(tree, "image", visitor);
  };
}
