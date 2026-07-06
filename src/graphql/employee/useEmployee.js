import { useQuery, useMutation } from '@apollo/client';
import {
    GET_EMPLOYEES,
    CREATE_EMPLOYEE,
    UPDATE_EMPLOYEE,
    DELETE_EMPLOYEE,
    GET_EMPLOYEE_BY_ID,
} from './employee.js';

export const useAllGetEmployees = () => {
    const { loading, error, data, refetch } = useQuery(GET_EMPLOYEES);
    return {
        data: data?.employeeGetAll ?? [],
        isLoading: loading,
        error,
        refetch,
    };
};

export const useGetEmployee = (id) => {
    const { loading, error, data, refetch } = useQuery(GET_EMPLOYEE_BY_ID, {
        variables: { id },
        skip: !id,
    });
    return {
        data: data?.employeeGetOne ?? null,
        isLoading: loading,
        error,
        refetch,
    };
};

export const usePostEmployee = () => {
    const [createEmp] = useMutation(CREATE_EMPLOYEE);
    return {
        mutateAsync: async (empObj) => {
            const { data } = await createEmp({ variables: { input: empObj } });
            return data?.createEmployee;
        },
    };
};

export const usePutEmployee = () => {
    const [updateEmp] = useMutation(UPDATE_EMPLOYEE);
    return {
        mutateAsync: async (empObj) => {
            const { id, ...input } = empObj;
            const { data } = await updateEmp({ variables: { id, input } });
            return data?.updateEmployee;
        },
    };
};

export const useDeleteEmployee = () => {
    const [deleteEmp] = useMutation(DELETE_EMPLOYEE);
    return {
        mutateAsync: async (id) => {
            const { data } = await deleteEmp({ variables: { id } });
            return data?.deleteEmployee;
        },
    };
};