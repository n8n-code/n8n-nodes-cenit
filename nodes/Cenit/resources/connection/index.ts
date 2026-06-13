import type { INodeProperties } from 'n8n-workflow';

export const connectionDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Connection"
					]
				}
			},
			"options": [
				{
					"name": "GET Setup Connection",
					"value": "GET Setup Connection",
					"action": "Returns a list of connections",
					"description": "Returns a list of connections you've previously created. The connections are returned in sorted order, with the most recent connection appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup/connection"
						}
					}
				},
				{
					"name": "POST Setup Connection",
					"value": "POST Setup Connection",
					"action": "Create or update a connection",
					"description": "Creates or updates the specified connection by setting the values of the parameters passed. Any parameters not provided will be left unchanged.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup/connection"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup/connection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connection"
					],
					"operation": [
						"GET Setup Connection"
					]
				}
			}
		},
		{
			"displayName": "POST /setup/connection",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Connection"
					],
					"operation": [
						"POST Setup Connection"
					]
				}
			}
		},
];
