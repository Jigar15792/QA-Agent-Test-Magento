<?php

namespace Dolphin\InfiniteScroll\Model\Config\Source;

use Magento\Framework\Data\OptionSourceInterface;

/**
 * Provides load type options for the Infinite Scroll configuration.
 */
class LoadType implements OptionSourceInterface
{
    /**
     * Returns available load type options.
     *
     * @return array
     */
    public function toOptionArray(): array
    {
        return [
            ['value' => null, 'label' => __('None - module is disabled')],
            ['value' => 'auto', 'label' => __('Automatic - on page scroll')],
            ['value' => 'button', 'label' => __('Button - on button click')],
            ['value' => 'combined', 'label' => __('Combined - automatic + button')],
            ['value' => 'combined_button_auto', 'label' => __('Combined - button + automatic')]
        ];
    }
}
