

"use client"

import { createColumnHelper } from "@tanstack/react-table"
import { DataTableFeatures } from "./data-table-features"
import  Images  from "next/image"
import { MoreHorizontal } from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Button } from "@base-ui/react/button"

// This type is used to define the shape of our data.
// You can use a Zod schema here if you want.
export type Products = {
  id: number
  title: string
  price: number
  category: string
  brand: string
  sku: string
  stock:number
  images:string[]
  
}

// Use `accessor` for data columns and `display` for columns without one.
const columnHelper = createColumnHelper<DataTableFeatures, Products>()

function SelectionCheckbox({
  checked,
  indeterminate = false,
  label,
  onChange,
}: {
  checked: boolean
  indeterminate?: boolean
  label: string
  onChange: (checked: boolean) => void
}) {
  return (
    <input
      type="checkbox"
      checked={checked}
      ref={(element) => {
        if (element) element.indeterminate = indeterminate
      }}
      onChange={(event) => onChange(event.currentTarget.checked)}
      aria-label={label}
      aria-checked={indeterminate ? "mixed" : checked}
      className="size-4 accent-primary"
    />
  )
}

export const columns = columnHelper.columns([
   columnHelper.display({
    id: "select",
    header: ({ table }) => (
      <SelectionCheckbox
        checked={table.getIsAllPageRowsSelected()}
        indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
        onChange={(checked) => table.toggleAllPageRowsSelected(checked)}
        label="Select all"
      />
    ),
    cell: ({ row }) => (
      <SelectionCheckbox
        checked={row.getIsSelected()}
        onChange={(checked) => row.toggleSelected(checked)}
        label="Select row"
      />
    ),
    enableSorting: false,
    enableHiding: false,
  }),
  columnHelper.accessor("brand", {
    header: "Brand",
  }),
  columnHelper.accessor("id", {
    header: "ID",
  }),
  columnHelper.accessor("sku", {
    header: "SKU",
  }),
   columnHelper.accessor("images", {
    header: "Prod Image",
     enableSorting: false,
    cell: ({row})=> {
       console.log(`===>image`,row.getValue("images"));
    const [productImg]:string[] = row.getValue("images");
return <Images
src={productImg}
alt="productImage"
width={100}
height={100}
/>
    }
    }),
      columnHelper.accessor("price", {
    header: () => <div className="text-right">Price</div>,
    cell: ({ row }) => {
      const amount = parseFloat(row.getValue("price"))
      const formatted = new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
      }).format(amount)
 
      return <div className="text-right font-medium">{formatted}</div>
    },
    }),
    
   columnHelper.accessor("title", {
    header: "Prod Title",
    }),
    columnHelper.accessor("category", {
    header: "Prod Category",
    }),
     columnHelper.accessor("stock", {
    header: "Stock Quantity",
    }),


      columnHelper.display({
    id: "actions",
    cell: ({ row }) => {
      const product = row.original
 
      return (
        <DropdownMenu>
          <DropdownMenuTrigger
            render={<Button  className="h-8 w-8 p-0" />}
          >
            <span className="sr-only">Open menu</span>
            <MoreHorizontal className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
               <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem
              onClick={() => navigator.clipboard.writeText(product.id.
                toString())}
            >
              Copy payment ID
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>View product</DropdownMenuItem>
            <DropdownMenuItem>View product details</DropdownMenuItem>
            </DropdownMenuGroup>
           
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  }),
])