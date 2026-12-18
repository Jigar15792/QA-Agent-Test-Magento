<?php

namespace Dolphin\InfiniteScroll\Model\Config\Source;

use Magento\Framework\Data\OptionSourceInterface;

/**
 * Provides desktop style options for the Infinite Scroll configuration.
 */
class DesktopStyle implements OptionSourceInterface
{
    /**
     * Returns available desktop style options as an array.
     *
     * @return array
     */
    public function toOptionArray(): array
    {
        return [
            ['value' => 'arrow', 'label' => __('Arrow only')],
            ['value' => 'text', 'label' => __('Arrow and text')],
            ['value' => 'edge', 'label' => __('Arrow and text (page edge)')],
        ];
    }
}
