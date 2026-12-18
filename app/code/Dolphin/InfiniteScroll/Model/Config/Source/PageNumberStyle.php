<?php

namespace Dolphin\InfiniteScroll\Model\Config\Source;

use Magento\Framework\Data\OptionSourceInterface;

/**
 * Provides options for page number style in the Infinite Scroll configuration.
 */
class PageNumberStyle implements OptionSourceInterface
{
    /**
     * Returns available options for page number style.
     *
     * @return array
     */
    public function toOptionArray(): array
    {
        return [
            ['value' => 'button', 'label' => __('Button')],
            ['value' => 'divider', 'label' => __('Text with divider')],
            ['value' => 'background', 'label' => __('Text with background')],
        ];
    }
}
