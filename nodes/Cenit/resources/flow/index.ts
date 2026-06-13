import type { INodeProperties } from 'n8n-workflow';

export const flowDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Flow"
					]
				}
			},
			"options": [
				{
					"name": "GET Setup Flow",
					"value": "GET Setup Flow",
					"action": "Returns a list of flows",
					"description": "Returns a list of flows you've previously created. The flows are returned in sorted order, with the most recent flow appearing first.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/setup/flow/"
						}
					}
				},
				{
					"name": "POST Setup Flow",
					"value": "POST Setup Flow",
					"action": "Create or update a flow",
					"description": "Creates or updates the specified flow. Any parameters not provided will be left unchanged.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/setup/flow/"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /setup/flow/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Flow"
					],
					"operation": [
						"GET Setup Flow"
					]
				}
			}
		},
		{
			"displayName": "POST /setup/flow/",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Flow"
					],
					"operation": [
						"POST Setup Flow"
					]
				}
			}
		},
];
