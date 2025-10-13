<?php

namespace App\Traits;

trait ApiResponseTrait
{
    /**
     * Send a success JSON response
     */
    protected function successResponse($data = [], string $message = 'Success', int $code = 200)
    {
        return response()->json([
            'status' => 'success',
            'message' => $message,
            'data' => $data,
        ], $code);
    }

    /**
     * Send an error JSON response
     */
    protected function errorResponse(string $message = 'Something went wrong', $errors = [], int $code = 500)
    {
        $response = [
            'status' => 'error',
            'message' => $message,
        ];

        if (!empty($errors)) {
            $response['errors'] = $errors;
        }

        return response()->json($response, $code);
    }

    /**
     * Send a validation error response
     */
    protected function validationErrorResponse($errors, string $message = 'Validation failed')
    {
        return $this->errorResponse($message, $errors, 422);
    }

    /**
     * Send a not found response
     */
    protected function notFoundResponse(string $message = 'Resource not found')
    {
        return $this->errorResponse($message, [], 404);
    }
}
