import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetch_locations } from '../../api/rest'

function useLocations({
  page = 1,
  perPage = 10,
  search = "",
  type = "",
  address = "",
}) {
   return useQuery({
    queryKey: ["locations", page, perPage, search, type, address],
    queryFn: () =>
      fetch_locations({
        page,
        per_page: perPage,
        search,
        type,
        address,
      }),
    keepPreviousData: true,
    staleTime: 5 * 60 * 1000,
  });
};

export default useLocations
