import React from 'react'
import { useQuery } from '@tanstack/react-query'
import { fetch_categories } from '../../api/rest'

function useCategories({
  page = 1,
  perPage = 10,
  search = "",
  parent = "",
}) {
 return useQuery({
     queryKey: ["categories", page, perPage, search, parent],
     queryFn: () =>
       fetch_categories({
         page,
         per_page: perPage,
         search,
         parent,
       }),
     keepPreviousData: true,
     staleTime: 5 * 60 * 1000,
   });
 };
export default useCategories
