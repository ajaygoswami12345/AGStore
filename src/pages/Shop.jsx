import { useEffect, useState } from "react";

import {
  getProducts,
  getCategories,
  getCategoriesByProduct,
} from "../api/api";

import { useCart } from "../context/CartContext";

import {
  Link,
  useParams,
  useSearchParams,
} from "react-router-dom";

const Shop = () => {
  // =====================================================
  // URL
  // =====================================================

  const { category: pathCategory } = useParams();

  const [searchParams, setSearchParams] =
    useSearchParams();

  // =====================================================
  // CART
  // =====================================================

  const { addToCart } = useCart();

  // =====================================================
  // STATE
  // =====================================================

  const [loading, setLoading] =
    useState(true);

  const [error, setError] =
    useState(null);

  const [shopdata, setShopData] =
    useState([]);

  const [getCategory, setCategory] =
    useState([]);

  const [addedProductId, setAddedProductId] =
    useState(null);

  const [currentPage, setCurrentPage] =
    useState(1);

  const [totalProducts, setTotalProducts] =
    useState(0);

  const [sortBy, setSortBy] =
    useState("latest");

  const productsPerPage = 6;

  const totalPages = Math.ceil(
    totalProducts / productsPerPage
  );

  // =====================================================
  // SELECTED CATEGORIES
  // =====================================================

  /*
    Supported URLs:

    /Product
    []

    /Product/categories?category=beauty
    ["beauty"]

    /Product/categories?category=beauty&category=fragrances
    ["beauty", "fragrances"]

    /Product/categories/beauty
    ["beauty"]

    /Product/categories/beauty?category=fragrances
    ["beauty", "fragrances"]
  */

  const queryCategories =
    searchParams.getAll("category");

  const selectedCategories = [
    ...(pathCategory
      ? [pathCategory]
      : []),
    ...queryCategories.filter(
      (item) =>
        item !== pathCategory
    ),
  ];

  // =====================================================
  // GET CATEGORIES
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    const fetchCategories = async () => {
      try {
        const response =
          await getCategories();

        if (!cancelled) {
          setCategory(response || []);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      }
    };

    fetchCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  // =====================================================
  // GET PRODUCTS
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        // =================================================
        // NO FILTER
        // =================================================

        if (
          selectedCategories.length === 0
        ) {
          const skip =
            (currentPage - 1) *
            productsPerPage;

          const response =
            await getProducts(
              productsPerPage,
              skip
            );

          if (cancelled) {
            return;
          }

          setShopData(
            response?.products || []
          );

          setTotalProducts(
            response?.total || 0
          );

          return;
        }

        // =================================================
        // FILTERED PRODUCTS
        // =================================================

        const responses =
          await Promise.all(
            selectedCategories.map(
              (slug) =>
                getCategoriesByProduct(
                  slug,
                  0
                )
            )
          );

        if (cancelled) {
          return;
        }

        // =================================================
        // COMBINE PRODUCTS
        // =================================================

        const allProducts =
          responses.flatMap(
            (response) =>
              response?.products || []
          );

        // =================================================
        // REMOVE DUPLICATES
        // =================================================

        const uniqueProducts =
          Array.from(
            new Map(
              allProducts.map(
                (product) => [
                  product.id,
                  product,
                ]
              )
            ).values()
          );

        // =================================================
        // TOTAL
        // =================================================

        setTotalProducts(
          uniqueProducts.length
        );

        // =================================================
        // PAGINATION
        // =================================================

        const startIndex =
          (currentPage - 1) *
          productsPerPage;

        const endIndex =
          startIndex +
          productsPerPage;

        const paginatedProducts =
          uniqueProducts.slice(
            startIndex,
            endIndex
          );

        setShopData(
          paginatedProducts
        );
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
          setShopData([]);
          setTotalProducts(0);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchProducts();

    return () => {
      cancelled = true;
    };

    /*
      IMPORTANT:

      We intentionally do NOT set
      selectedCategories inside this effect.

      selectedCategories comes from the URL.
    */
  }, [
    pathCategory,
    searchParams.toString(),
    currentPage,
  ]);

  // =====================================================
  // CATEGORY CHECKBOX
  // =====================================================

  const handleCategoryChange = (
    slug
  ) => {
    const currentCategories =
      new Set(selectedCategories);

    // =================================================
    // REMOVE
    // =================================================

    if (
      currentCategories.has(slug)
    ) {
      currentCategories.delete(
        slug
      );
    }

    // =================================================
    // ADD
    // =================================================

    else {
      currentCategories.add(slug);
    }

    const updatedCategories = [
      ...currentCategories,
    ];

    // =================================================
    // CREATE URL PARAMETERS
    // =================================================

    const params =
      new URLSearchParams();

    updatedCategories.forEach(
      (item) => {
        params.append(
          "category",
          item
        );
      }
    );

    // =================================================
    // UPDATE ONLY SEARCH PARAMS
    //
    // IMPORTANT:
    // We DO NOT call navigate()
    // =================================================

    setSearchParams(params, {
      replace: true,
    });

    // =================================================
    // RESET PAGINATION
    // =================================================

    setCurrentPage(1);
  };

  // =====================================================
  // CLEAR FILTERS
  // =====================================================

  const handleClearCategories =
    () => {
      setSearchParams(
        {},
        {
          replace: true,
        }
      );

      setCurrentPage(1);
    };

  // =====================================================
  // ADD TO CART
  // =====================================================

  const handleAddToCart = (
    product
  ) => {
    const cartItem = {
      id: product.id,
      title: product.title,
      price: Number(
        product.price || 0
      ),
      quantity: 1,
      image:
        product.thumbnail ||
        product.images?.[0] ||
        "",
    };

    addToCart(cartItem);

    setAddedProductId(
      product.id
    );

    setTimeout(() => {
      setAddedProductId(null);
    }, 1500);
  };

  // =====================================================
  // PREVIOUS
  // =====================================================

  const handlePrevious = () => {
    if (currentPage > 1) {
      setCurrentPage(
        (prev) => prev - 1
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // =====================================================
  // NEXT
  // =====================================================

  const handleNext = () => {
    if (
      currentPage < totalPages
    ) {
      setCurrentPage(
        (prev) => prev + 1
      );

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  // =====================================================
  // PAGE CHANGE
  // =====================================================

  const handlePageChange = (
    page
  ) => {
    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =====================================================
  // SORT
  // =====================================================

  const sortedProducts =
    [...shopdata].sort(
      (a, b) => {
        // Latest
        if (
          sortBy === "latest"
        ) {
          return (
            Number(b.id) -
            Number(a.id)
          );
        }

        // Popularity
        if (
          sortBy === "popularity"
        ) {
          return (
            Number(
              b.rating || 0
            ) -
            Number(
              a.rating || 0
            )
          );
        }

        // A-Z
        if (
          sortBy === "az"
        ) {
          return (
            a.title || ""
          ).localeCompare(
            b.title || ""
          );
        }

        return 0;
      }
    );

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <section className="py-20">
        <div className="flex justify-center items-center">
          <p className="text-lg font-semibold">
            Loading products...
          </p>
        </div>
      </section>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (error) {
    return (
      <section className="py-20">
        <div className="flex justify-center items-center">
          <p className="text-red-500 font-semibold">
            Error loading products:{" "}
            {error}
          </p>
        </div>
      </section>
    );
  }

  // =====================================================
  // JSX
  // =====================================================

  return (
    <section className="py-8">

      <div className="container mx-auto px-4">

        {/* =================================================
            SORT
        ================================================= */}

        <div className="flex justify-end items-center mb-6">

          <select
            value={sortBy}
            onChange={(e) =>
              setSortBy(
                e.target.value
              )
            }
            className="border rounded-lg px-4 py-2"
          >
            <option value="latest">
              Sort by Latest
            </option>

            <option value="popularity">
              Sort by Popularity
            </option>

            <option value="az">
              Sort by A-Z
            </option>
          </select>

        </div>

        {/* =================================================
            MAIN SHOP
        ================================================= */}

        <div className="flex flex-col md:flex-row">

          {/* =================================================
              SIDEBAR
          ================================================= */}

          <aside className="w-full md:w-1/4 p-4">

            <div className="m-5 bg-white p-4 rounded-lg shadow">

              <h2 className="text-xl font-bold mb-5">
                Category
              </h2>

              {/* =================================================
                  CLEAR FILTERS
              ================================================= */}

              {selectedCategories.length >
                0 && (
                <button
                  type="button"
                  onClick={
                    handleClearCategories
                  }
                  className="text-sm text-red-500 mb-4 hover:underline"
                >
                  Clear all filters
                </button>
              )}

              {/* =================================================
                  CATEGORY LIST
              ================================================= */}

              <div className="space-y-3">

                {getCategory.map(
                  (item) => (
                    <label
                      key={
                        item.slug
                      }
                      className="flex items-center gap-3 cursor-pointer"
                    >

                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(
                          item.slug
                        )}
                        onChange={() =>
                          handleCategoryChange(
                            item.slug
                          )
                        }
                        className="form-checkbox custom-checkbox"
                      />

                      <span className="pl-4">
                        {
                          item.name
                        }
                      </span>

                    </label>
                  )
                )}

              </div>

            </div>

          </aside>

          {/* =================================================
              PRODUCTS
          ================================================= */}

          <main className="w-full md:w-3/4 p-4">

            {/* =================================================
                SELECTED FILTERS
            ================================================= */}

            {selectedCategories.length >
              0 && (
              <div className="mb-5">

                <p className="text-sm text-gray-500 mb-2">
                  Selected categories:
                </p>

                <div className="flex flex-wrap gap-2">

                  {selectedCategories.map(
                    (slug) => (
                      <span
                        key={
                          slug
                        }
                        className="bg-primary text-white px-3 py-1 rounded-full text-sm"
                      >
                        {
                          slug
                        }
                      </span>
                    )
                  )}

                </div>

              </div>
            )}

            {/* =================================================
                PRODUCT GRID
            ================================================= */}

            {sortedProducts.length ===
            0 ? (
              <div className="text-center py-20">

                <p className="text-gray-500 text-lg">
                  No products found.
                </p>

              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

                {sortedProducts.map(
                  (item) => (
                    <div
                      key={
                        item.id
                      }
                      className="bg-white p-4 rounded-lg shadow"
                    >

                      {/* IMAGE */}

                      <Link
                        to={`/product/${item.id}`}
                      >
                        <img
                          src={
                            item.thumbnail ||
                            item.images?.[0] ||
                            ""
                          }
                          alt={
                            item.title
                          }
                          className="w-full h-64 object-cover mb-4 rounded-lg"
                        />
                      </Link>

                      {/* TITLE */}

                      <Link
                        to={`/product/${item.id}`}
                        className="text-lg font-semibold mb-2 block hover:text-primary"
                      >
                        {
                          item.title
                        }
                      </Link>

                      {/* CATEGORY */}

                      <p className="my-2 text-gray-500">
                        {
                          item.category
                        }
                      </p>

                      {/* PRICE */}

                      <div className="flex items-center mb-4">

                        <span className="text-lg font-bold text-primary">
                          $
                          {
                            item.price
                          }
                        </span>

                        {item.discountPercentage && (
                          <span className="text-sm ml-2 text-green-600">
                            {
                              item.discountPercentage
                            }
                            % OFF
                          </span>
                        )}

                      </div>

                      {/* RATING */}

                      <p className="text-sm text-gray-500 mb-3">
                        ⭐{" "}
                        {
                          item.rating ||
                          0
                        }
                      </p>

                      {/* ADD TO CART */}

                      <button
                        type="button"
                        onClick={() =>
                          handleAddToCart(
                            item
                          )
                        }
                        className={`w-full border font-semibold py-2 px-4 rounded-full transition-colors ${
                          addedProductId ===
                          item.id
                            ? "bg-green-600 border-green-600 text-black hover:bg-green-700"
                            : "bg-primary border-transparent hover:bg-transparent hover:border-primary text-white hover:text-primary"
                        }`}
                      >
                        {addedProductId ===
                        item.id
                          ? "Added to Cart"
                          : "Add to Cart"}
                      </button>

                    </div>
                  )
                )}

              </div>
            )}

            {/* =================================================
                PAGINATION
            ================================================= */}

            {totalPages > 1 && (
              <div className="flex justify-center mt-8">

                <nav aria-label="Page navigation">

                  <ul className="inline-flex items-center space-x-2">

                    {/* PREVIOUS */}

                    <li>

                      <button
                        type="button"
                        disabled={
                          currentPage ===
                          1
                        }
                        onClick={
                          handlePrevious
                        }
                        className="px-4 h-10 rounded-full hover:bg-primary hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>

                    </li>

                    {/* PAGE NUMBERS */}

                    {Array.from(
                      {
                        length:
                          Math.min(
                            4,
                            totalPages
                          ),
                      },
                      (
                        _,
                        index
                      ) => {

                        const page =
                          Math.floor(
                            (currentPage -
                              1) /
                              4
                          ) *
                            4 +
                          index +
                          1;

                        if (
                          page >
                          totalPages
                        ) {
                          return null;
                        }

                        return (
                          <li
                            key={
                              page
                            }
                          >

                            <button
                              type="button"
                              onClick={() =>
                                handlePageChange(
                                  page
                                )
                              }
                              className={`w-10 h-10 flex items-center justify-center rounded-full ${
                                currentPage ===
                                page
                                  ? "bg-primary text-white"
                                  : "hover:bg-primary hover:text-white"
                              }`}
                            >
                              {
                                page
                              }
                            </button>

                          </li>
                        );
                      }
                    )}

                    {/* NEXT */}

                    <li>

                      <button
                        type="button"
                        disabled={
                          currentPage ===
                          totalPages
                        }
                        onClick={
                          handleNext
                        }
                        className="px-4 h-10 rounded-full hover:bg-primary hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>

                    </li>

                  </ul>

                </nav>

              </div>
            )}

          </main>

        </div>
      </div>
    </section>
  );
};

export default Shop;