import type { INodeProperties } from 'n8n-workflow';

export const dataTypeDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Data Type"
					]
				}
			},
			"options": [
				{
					"name": "GET Setup Data Type",
					"value": "GET Setup Data Type",
					"action": "Returns a list of data types",
					"description": "Returns a list of data types you've previously created. The data types are returned in sorted order, with the most recent DataType appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup/data_type/"
						}
					}
				},
				{
					"name": "POST Setup Data Type",
					"value": "POST Setup Data Type",
					"action": "Create or update a data type",
					"description": "Creates or updates the specified data type by setting the values of the parameters passed. Any parameters not provided will be left unchanged.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup/data_type/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup/data_type/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data Type"
					],
					"operation": [
						"GET Setup Data Type"
					]
				}
			}
		},
		{
			"displayName": "POST /setup/data_type/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Data Type"
					],
					"operation": [
						"POST Setup Data Type"
					]
				}
			}
		},
];
