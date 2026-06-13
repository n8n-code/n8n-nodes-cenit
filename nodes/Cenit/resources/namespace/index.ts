import type { INodeProperties } from 'n8n-workflow';

export const namespaceDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Namespace"
					]
				}
			},
			"options": [
				{
					"name": "GET Setup Namespace",
					"value": "GET Setup Namespace",
					"action": "Returns a list of namespaces",
					"description": "Returns a list of namespaces you've previously created. The namespaces are returned in sorted order, with the most recent namespace appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup/namespace/"
						}
					}
				},
				{
					"name": "POST Setup Namespace",
					"value": "POST Setup Namespace",
					"action": "Create or update a namespace",
					"description": "Creates or updates the specified namespace. Any parameters not provided will be left unchanged.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup/namespace/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup/namespace/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespace"
					],
					"operation": [
						"GET Setup Namespace"
					]
				}
			}
		},
		{
			"displayName": "POST /setup/namespace/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Namespace"
					],
					"operation": [
						"POST Setup Namespace"
					]
				}
			}
		},
];
