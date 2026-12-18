define(["jquery"], function ($) {
    return {
        init: function (config) {
            var totalPages = config.totalPages;
            var mode = config.viewMode;
            var loadingType = config.loadingType;
            var autoLoadedNextPage = config.autoLoadedPage;
            var autoLoadedPrevPage = config.autoLoadedPage;
            var beforeAutoLoadedNextPage = config.beforeAutoLoadedPage;
            var beforeAutoLoadedPrevPage = config.beforeAutoLoadedPage;
            var isDisplayPageNumber = config.isDisplayPageNumber;
            var pageNumberStyle = config.pageNumberStyle;
            var showCounter = config.showCounter;
            var totalItems = config.totalItems;
            var loadedProduct = config.loadedProduct;
            var showBackToTop = config.showBackToTop;
            var isLoader = config.isLoader;
            var nextPage = config.currentPage + 1;
            var previousPage = config.currentPage - 1;
            var productsGroup = config.productsGroup;
            var productLink = config.productLink;
            var currentPage = config.currentPage;
            var loadPage;

            const updatePageInURL = (page) => {
                const urlObj = new URL(window.location.href);
                urlObj.searchParams.set("p", page);
                history.replaceState(null, "", urlObj.toString());
            };

            const handlePageInURL = async () => {
                const windowHeight = $(window).height();
                const scrollTop = $(window).scrollTop();
                $(".product-items").each(function () {
                    const pageNumberElement = $(this);

                    const offsetTop = pageNumberElement.offset().top;
                    const scrollThreshold = 100;
                    if (
                        scrollTop + windowHeight >=
                            offsetTop - scrollThreshold &&
                        scrollTop <= offsetTop + scrollThreshold
                    ) {
                        const pageNum = pageNumberElement.attr("page");
                        if (currentPage !== parseInt(pageNum)) {
                            currentPage = parseInt(pageNum);
                            updatePageInURL(currentPage);
                        }
                    }
                });
            };

            $(window).on("scroll", handlePageInURL);

            if (showBackToTop) {
                $(".dws-backto-top").click(function (e) {
                    e.preventDefault();
                    $("html, body").animate({ scrollTop: 0 }, "slow");
                });
            }

            const handleCounter = () => {
                if ($(window).scrollTop() >= window.innerHeight * 0.2) {
                    if (showCounter) {
                        $(".dws-scroll-counter-container").show();
                        $(".dws-total-products").html(`/${totalItems}`);
                        $(".dws-loaded-products").html(loadedProduct);
                    }
                    if (showBackToTop) {
                        if (window.innerWidth > 768) {
                            $(".desk-backto-top").show();
                            $(".mobile-backto-top").hide();
                        } else {
                            $(".mobile-backto-top").show();
                            $(".desk-backto-top").hide();
                        }
                    }
                } else {
                    $(".dws-scroll-counter-container").hide();
                    if (window.innerWidth > 768) {
                        $(".desk-backto-top").hide();
                    } else {
                        $(".mobile-backto-top").hide();
                    }
                }
            };
            if (showCounter || showBackToTop) {
                $(window).on("scroll", handleCounter);
            }
            const handleScroll = async () => {
                if (
                    $(window).scrollTop() + $(window).height() >=
                    $(document).height()
                ) {
                    if (nextPage <= totalPages) {
                        if (loadPage == nextPage) return; // prevent duplicate load
                        loadPage = nextPage;
                        await loadData(nextPage, "next");
                    } else {
                        $(window).off("scroll", handleScroll);
                    }

                    if (loadingType == "combined") {
                        if (autoLoadedNextPage <= 1 && nextPage < totalPages) {
                            $(window).off("scroll", handleScroll);
                            $("#load-nxt-btn").show();
                        }
                        autoLoadedNextPage--;
                    }
                }
            };
            const handlePrevScroll = async () => {
                if ($(window).scrollTop() == 0) {
                    if (previousPage > 0) {
                        if (loadPage == previousPage) return; // prevent duplicate load
                        loadPage = previousPage;
                        await loadData(previousPage, "prev");
                    } else {
                        $(window).off("scroll", handlePrevScroll);
                    }

                    if (loadingType == "combined") {
                        if (autoLoadedPrevPage <= 1 && previousPage > 0) {
                            $(window).off("scroll", handlePrevScroll);
                            $("#load-pre-btn").show();
                        }
                        autoLoadedPrevPage--;
                    }
                }
            };
            if (
                (loadingType == "auto" || loadingType == "combined") &&
                totalPages > 1
            ) {
                $("#load-nxt-btn").hide();
                $(window).on("scroll", handleScroll);

                if (previousPage > 0) {
                    $("#load-pre-btn").hide();
                    $(window).on("scroll", handlePrevScroll);
                }
            }
            $("#toolbar-amount").hide();

            $("#load-nxt-btn").click(async function (e) {
                e.preventDefault();
                await loadData(nextPage, "next");
                if (loadingType == "combined_button_auto") {
                    if (beforeAutoLoadedNextPage <= 1) {
                        $("#load-nxt-btn").hide();
                        $(window).on("scroll", handleScroll);
                    }
                    beforeAutoLoadedNextPage--;
                }
                if (totalPages < nextPage) {
                    $("#load-nxt-btn").hide();
                }
            });

            $("#load-pre-btn").click(async function (e) {
                e.preventDefault();
                if (loadingType == "combined_button_auto") {
                    if (beforeAutoLoadedPrevPage <= 1) {
                        $("#load-pre-btn").hide();
                        $(window).on("scroll", handlePrevScroll);
                    }
                    beforeAutoLoadedPrevPage--;
                }
                await loadData(previousPage, "prev");
                if (previousPage < 1) {
                    $("#load-pre-btn").hide();
                }
            });

            function loadData(page, action) {
                return new Promise((resolve, reject) => {
                    if (isLoader) {
                        $(".loader").show();
                    } else {
                        $("body").trigger("processStart");
                    }

                    let currentUrl = window.location.href;
                    const urlObj = new URL(currentUrl);
                    urlObj.searchParams.delete("p");
                    currentUrl = urlObj.href;

                    $.ajax({
                        url: currentUrl,
                        type: "post",
                        data: { p: page },
                        dataType: "html",
                        success: function (res) {
                            let productSelector = `div.products-${mode}.wrapper .product-items .item`;
                            if (productsGroup && productLink) {
                                productSelector =
                                    "div" + productsGroup + " " + productLink;
                            }

                            if ($(res).find(productSelector)) {
                                var items_grid = $(res).find(productSelector);
                                if (!items_grid.length) {
                                    console.error("Matching class not found");
                                    reject(
                                        new Error("No matching products found")
                                    );
                                    return;
                                }

                                loadedProduct += items_grid.length;
                                $(".dws-loaded-products").html(loadedProduct);

                                let html = "";
                                if (isDisplayPageNumber) {
                                    html +=
                                        `<div class=" dolphin-pagenumber dolphin-scroll-pagenumberstyle-` +
                                        pageNumberStyle +
                                        `" >Page #${page}</div>`;
                                }

                                html +=
                                    `<ol class="products list items product-items dws-scroll-page-` +
                                    page +
                                    `" page="${page}" ></ol>
                                        `;

                                if (action == "next") {
                                    $(".products.wrapper").append(html);
                                    $(
                                        `.products.wrapper .dws-scroll-page-${page}`
                                    ).append(items_grid);
                                    nextPage++;
                                } else {
                                    $(".products.wrapper").prepend(html);
                                    $(
                                        `.products.wrapper .dws-scroll-page-${page}`
                                    ).append(items_grid);
                                    previousPage--;
                                }
                                $('div[class*="swatch-opt-"]').trigger(
                                    "contentUpdated"
                                );
                                $('div[class*="product-item-actions"]').trigger(
                                    "contentUpdated"
                                );

                                resolve("Data loaded successfully");
                            } else {
                                reject(
                                    new Error(
                                        "Product selector not found in response"
                                    )
                                );
                            }
                        },
                        error: function (error) {
                            reject(error);
                        },
                        complete: function () {
                            if (isLoader) {
                                $(".loader").hide();
                            } else {
                                $("body").trigger("processStop");
                            }
                            updatePageInURL(page);
                        },
                    });
                });
            }
        },
    };
});
