<?php

namespace Dolphin\InfiniteScroll\Model\Config\Source;

use Magento\Framework\Data\OptionSourceInterface;

/**
 * Provides style options for mobile devices in the Infinite Scroll configuration.
 */
class MobileStyle implements OptionSourceInterface
{
    /**
     * Returns available mobile style options.
     *
     * @return array
     */
    public function toOptionArray(): array
    {
        return [
            ['value' => 'arrow', 'label' => __('Arrow only')],
            ['value' => 'text', 'label' => __('Arrow and text')],
        ];
    }
}
