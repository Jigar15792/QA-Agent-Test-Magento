<?php

namespace Dolphin\InfiniteScroll\ViewModel;

use Magento\Framework\View\Element\Block\ArgumentInterface;

class Data implements ArgumentInterface
{
    /**
     * @var \Magento\Store\Model\StoreManagerInterface
     */
    private $_storeManager;

    /**
     * @var \Magento\Framework\App\Config\ScopeConfigInterface
     */
    private $_scopeConfig;

    /**
     * Constructor
     *
     * @param \Magento\Framework\App\Config\ScopeConfigInterface $scopeConfig
     * @param \Magento\Store\Model\StoreManagerInterface $storeManager
     */
    public function __construct(
        \Magento\Framework\App\Config\ScopeConfigInterface $scopeConfig,
        \Magento\Store\Model\StoreManagerInterface $storeManager
    ) {
        $this->_scopeConfig = $scopeConfig;
        $this->_storeManager = $storeManager;
    }

    /**
     * Get default configuration value by path
     *
     * @param string $path
     * @return mixed
     */
    public function getDefaultConfig($path)
    {
        return $this->_scopeConfig->getValue(
            $path,
            \Magento\Store\Model\ScopeInterface::SCOPE_STORE,
            $this->_storeManager->getStore()->getId()
        );
    }

    /**
     * Get loading type configuration
     *
     * @return string
     */
    public function getLoadingType()
    {
        return $this->getDefaultConfig("infinitescroll/general/loadtype");
    }

    /**
     * Get the number of pages to be loaded before the button appears
     *
     * @return int
     */
    public function getAutoLoadedPage()
    {
        return $this->getDefaultConfig("infinitescroll/general/dolphin_scroll_general_num_pages_before_button");
    }

    /**
     * Get the number of pages to be loaded before automatic loading
     *
     * @return int
     */
    public function getBeforeAutoLoadedPage()
    {
        return $this->getDefaultConfig("infinitescroll/general/dolphin_scroll_general_num_pages_before_auto");
    }

    /**
     * Check if page numbers should be displayed
     *
     * @return bool
     */
    public function isDisplayPageNumber()
    {
        return $this->getDefaultConfig("infinitescroll/general/dolphin_scroll_general_page_numbers");
    }

    /**
     * Get page number style configuration
     *
     * @return string
     */
    public function pageNumberStyle()
    {
        return $this->getDefaultConfig("infinitescroll/general/dolphin_scroll_general_page_number_style");
    }

    /**
     * Check if the product counter should be displayed
     *
     * @return bool
     */
    public function showCounter()
    {
        return $this->getDefaultConfig("infinitescroll/general/dolphin_scroll_general_product_counter");
    }

    /**
     * Get the counter color configuration
     *
     * @return string
     */
    public function counterColor()
    {
        return $this->getDefaultConfig("infinitescroll/general/dolphin_scroll_general_counter_color");
    }

    /**
     * Get the label for the previous button
     *
     * @return string
     */
    public function prevButtonLable()
    {
        $lable = $this->getDefaultConfig("infinitescroll/button/dolphin_scroll_button_label_before");
        if (!$lable) {
            $lable = "Load Previous";
        }
        return $lable;
    }

    /**
     * Get the label for the next button
     *
     * @return string
     */
    public function nextButtonLable()
    {
        $lable = $this->getDefaultConfig("infinitescroll/button/dolphin_scroll_button_label_after");
        if (!$lable) {
            $lable = "Load Next";
        }
        return $lable;
    }

    /**
     * Get the button color configuration
     *
     * @return string
     */
    public function buttonColor()
    {
        return $this->getDefaultConfig("infinitescroll/button/dolphin_scroll_button_color");
    }

    /**
     * Get the loader image configuration and its status
     *
     * @return array
     */
    public function loaderImg()
    {
        $img = $this->getDefaultConfig("infinitescroll/general/loader_image");
        $status = false;
        if ($img) {
            $status = true;
        }

        return [
            'img' => $this->_storeManager->getStore()->getBaseUrl(\Magento\Framework\UrlInterface::URL_TYPE_MEDIA)
                . '/InfiniteScroll/' . $img,
            'status' => $status
        ];
    }

    /**
     * Check if the "Back to Top" button should be displayed
     *
     * @return bool
     */
    public function showBackToTop()
    {
        return $this->getDefaultConfig("infinitescroll/scrollinfo/dolphin_scroll_info_enabled");
    }

    /**
     * Get the style for the "Back to Top" button on desktop
     *
     * @return string
     */
    public function deskBackToTop()
    {
        return $this->getDefaultConfig("infinitescroll/scrollinfo/dolphin_scroll_info_style_desktop");
    }

    /**
     * Get the style for the "Back to Top" button on mobile
     *
     * @return string
     */
    public function mobileBackToTop()
    {
        return $this->getDefaultConfig("infinitescroll/scrollinfo/dolphin_scroll_info_style_mobile");
    }

    /**
     * Get the color for the "Back to Top" button
     *
     * @return string
     */
    public function buttonColorBackToTop()
    {
        return $this->getDefaultConfig("infinitescroll/scrollinfo/dolphin_scroll_info_color");
    }

    /**
     * Get the products group class
     *
     * @return string
     */
    public function productsGroup()
    {
        return $this->getDefaultConfig("infinitescroll/domselector/dolphin_scroll_products_group");
    }

    /**
     * Get the product link class
     *
     * @return string
     */
    public function productLink()
    {
        return $this->getDefaultConfig("infinitescroll/domselector/dolphin_scroll_products_link");
    }
}
