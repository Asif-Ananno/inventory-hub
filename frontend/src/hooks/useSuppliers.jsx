import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetch_suppliers } from '../../api/rest'

function useSuppliers({
  page = 1,
  perPage = 10,
  search = "",
  location = "",
}) {
   return useQuery({
    queryKey: ["suppliers", page, perPage, search, location],
    queryFn: () =>
      fetch_suppliers({
        page,
        per_page: perPage,
        search,
        location,
      }),
    keepPreviousData: true,
    staleTime: 5 * 60 * 1000,
  });
};

export default useSuppliers
