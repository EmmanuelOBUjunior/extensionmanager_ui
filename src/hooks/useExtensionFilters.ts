import { useCallback, useMemo, useState } from "react"
import type { Extension, FilterTypes } from "../types/types"

export const useExtensionFilters = (extensions:Extension[])=>{
    const [activeFilter, setActiveFilter] = useState<FilterTypes>('all')

    const filteredExtensions = useMemo(()=>{
        switch(activeFilter){
            case 'active':
                return extensions.filter(extension => extension.isActive);
            case 'inactive':
                return extensions.filter(extension => !extension.isActive);
            default:
                return extensions;
        }
    }, [extensions, activeFilter])

    const handleFIlterChange = useCallback((filter:FilterTypes)=>{
        setActiveFilter(filter)
    },[])

    return{
        activeFilter,
        setActiveFilter: handleFIlterChange,
        filteredExtensions
    }

}